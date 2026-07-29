export const ColorFormat = {
	A3I5: 1,		// 8 bits-> 0-4: index; 5-7: alpha
	colors4: 2,		// 2 bits for 4 colors
	colors16: 3,	// 4 bits for 16 colors
	colors256: 4,	// 8 bits for 256 colors
	texel4x4: 5,	// 32bits, 2bits per Texel (only in textures)
	A5I3: 6,		// 8 bits-> 0-2: index; 3-7: alpha
	direct: 7,		// 16bits, color with BGR555 encoding
	colors2: 8,		// 1 bit for 2 colors
	BGRA32: 9,		// 32 bits -> ABGR
	A4I4: 10,
	ABGR32: 11
} as const;

export type ColorFormat = Enum<typeof ColorFormat>;
export type RGBA = [r: number, g: number, b: number, a: number];

export function bgr555(data: Buffer) {
	const colors: RGBA[] = [];
	for (let i = 0; i < data.length; i += 2) {
		const color = data.readUInt16LE(i);
		colors.push([
			(color & 0x1F) * 8,
			((color >> 5) & 0x1F) * 8,
			((color >> 10) & 0x1F) * 8,
			255,
		]);
	}
	return colors;
}

export function read16BitColor(paletteValue: number): RGBA {
	return [
		(paletteValue & 0x1F) * 8.25,
		((paletteValue & 0x3E0) >> 5) * 8.25,
		((paletteValue & 0x7C00) >> 10) * 8.25,
		255,
	]
}

export function drawTiledImage(buffer: Buffer, palette: RGBA[], width: number, height: number, tileWidth: number, tileHeight: number, bpp: number) {
	if (bpp !== 1 && bpp !== 2 && bpp !== 4 && bpp !== 8) {
		throw new Error(`bpp must be a multiple of 2; received: ${bpp}`);
	}

	const pixelsPerByte = 8 / bpp;
	if (width * height / pixelsPerByte > buffer.length) {
		throw new Error(`invalid input image`);
	}

	const bytesPerTile = tileWidth * tileHeight / pixelsPerByte;
	const tileCount = width * height / (tileWidth * tileHeight);
	const widthInTiles = width / tileWidth;

	const image = Buffer.alloc(width * height * 4);
	for (let tile = 0; tile < tileCount; tile++) {
		const tileX = tile % widthInTiles;
		const tileY = Math.floor(tile / widthInTiles);
		for (let yT = 0; yT < tileHeight; yT++) {
			for (let xT = 0; xT < tileWidth; xT++) {
 				let value = buffer[tile * bytesPerTile + yT * tileWidth / pixelsPerByte + xT / pixelsPerByte];
				if (pixelsPerByte !== 1) {
					value = (value >> (xT % pixelsPerByte) * bpp) & ((1 << bpp) - 1);
				}
				const x = tileX * tileWidth + xT;
				const y = tileY * tileHeight + yT;
				const index = (y * width + x) * 4;
				const color = palette[value];
				image[index + 0] = color[0];
				image[index + 1] = color[1];
				image[index + 2] = color[2];
				image[index + 3] = color[3];
			}
		}
	}

	return image;
}