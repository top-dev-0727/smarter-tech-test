export function sort(width: number, height: number, length: number, mass: number): string {
    const volume: number = width * height * length;

    const isBulky: boolean =
        volume >= 1000000 || width >= 150 || height >= 150 || length >= 150;

    const isHeavy: boolean = mass >= 20;

    if (isBulky && isHeavy) {
        return "REJECTED";
    } else if (isBulky || isHeavy) {
        return "SPECIAL";
    } else {
        return "STANDARD";
    }
}