/** @jest-environment node */
import {noteContent} from "./nostr.service";

const image = "https://example.org/photo.png";

test("an untouched or cleared caption produces just the image URL", () => {
    expect(noteContent(undefined, image)).toBe(image);
    expect(noteContent("", image)).toBe(image);
});

test("keeps text and separates captions from the image URL", () => {
    expect(noteContent("hello")).toBe("hello");
    expect(noteContent("hello", image)).toBe("hello\n\n" + image);
    expect(noteContent("undefined", image)).toBe("undefined\n\n" + image);
});
