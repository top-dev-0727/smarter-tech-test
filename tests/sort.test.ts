import { sort } from "../src/sort";

describe("sort function", () => {
    test("STANDARD when not bulky and not heavy", () => {
        expect(sort(50, 50, 50, 10)).toBe("STANDARD"); // volume = 125000
    });

    test("SPECIAL when bulky by volume only", () => {
        expect(sort(100, 100, 100, 10)).toBe("SPECIAL"); // volume = 1,000,000
    });

    test("SPECIAL when bulky by dimension only", () => {
        expect(sort(150, 10, 10, 10)).toBe("SPECIAL"); // one dimension >= 150
    });

    test("SPECIAL when heavy only", () => {
        expect(sort(50, 50, 50, 20)).toBe("SPECIAL"); // mass >= 20
    });

    test("REJECTED when both bulky and heavy", () => {
        expect(sort(200, 100, 100, 25)).toBe("REJECTED"); // bulky + heavy
    });

    test("Edge case: exactly at bulky and heavy thresholds", () => {
        expect(sort(100, 100, 100, 20)).toBe("REJECTED");
    });
});