import type { Message } from "@earendil-works/pi-ai";
import { describe, expect, it } from "vitest";
import { admitManyImageRequest, omitOversizedImages } from "./image-admission.js";

function pngBase64(width: number, height: number): string {
  const bytes = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]).copy(bytes);
  bytes.write("IHDR", 12, "latin1");
  bytes.writeUInt32BE(width, 16);
  bytes.writeUInt32BE(height, 20);
  return bytes.toString("base64");
}

const TALL = pngBase64(780, 14182);
const NORMAL = pngBase64(1688, 1514);
const NOTICE =
  "[Image omitted: 780x14182 px exceeds the 8000 px longest-edge limit for model input.]";

describe("omitOversizedImages", () => {
  it("replaces an oversized image in a user prompt and keeps its position", () => {
    const messages: Message[] = [{
      role: "user",
      content: [
        { type: "text", text: "before" },
        { type: "image", data: TALL, mimeType: "image/png" },
        { type: "image", data: NORMAL, mimeType: "image/png" },
      ],
      timestamp: 1,
    }];
    const [user] = omitOversizedImages(messages);
    expect(user?.content).toEqual([
      { type: "text", text: "before" },
      { type: "text", text: NOTICE },
      { type: "image", data: NORMAL, mimeType: "image/png" },
    ]);
    expect(messages[0]?.content).toHaveLength(3);
    expect((messages[0]?.content as Array<{ type: string }>)[1]?.type).toBe("image");
  });

  it("returns the same array when every image is admissible", () => {
    const messages: Message[] = [
      { role: "user", content: "plain text", timestamp: 1 },
      {
        role: "user",
        content: [
          { type: "image", data: NORMAL, mimeType: "image/png" },
          { type: "image", data: "not-an-image", mimeType: "image/png" },
        ],
        timestamp: 2,
      },
    ];
    expect(omitOversizedImages(messages)).toBe(messages);
  });

  it("tightens the edge limit when an Anthropic request carries more than 20 images", () => {
    const image = { type: "image", data: pngBase64(3200, 400), mimeType: "image/png" };
    const atLimit = [{ role: "user", content: Array.from({ length: 20 }, () => ({ ...image })), timestamp: 1 }] as Message[];
    expect(admitManyImageRequest(atLimit)).toBe(atLimit);
    const overLimit = [{ role: "user", content: Array.from({ length: 21 }, () => ({ ...image })), timestamp: 1 }] as Message[];
    const admitted = admitManyImageRequest(overLimit);
    expect(admitted).not.toBe(overLimit);
    const content = admitted[0]?.content as Array<{ type: string; text?: string }>;
    expect(content[0]).toMatchObject({ type: "text" });
    expect(content[0]?.text).toContain("exceeds the 3000 px longest-edge limit");
  });

});
