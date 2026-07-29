import { createReader, createWriter, type IHiBufferReader } from '@/lib/hibyte';

// src: https://github.com/Barubary/dsdecmp/blob/master/CSharp/DSDecmp/Formats/Nitro/LZ11.cs
export function decompressLZ11(reader: IHiBufferReader) {
	const writer = createWriter();

	const type = reader.uint8();
	if (type !== 0x11) { throw new Error('invaid lz11 archive'); }// TODO: check

	let sizeBytes = reader.bytes(3);
	let decompressedSize = (sizeBytes[0]
		| (sizeBytes[1] << 8)
		| (sizeBytes[2] << 16));

	if (decompressedSize === 0) {
		sizeBytes = reader.bytes(4);
		decompressedSize = (sizeBytes[0]
			| (sizeBytes[1] << 8)
			| (sizeBytes[2] << 16)
			| (sizeBytes[3] << 24));
	}

	const bufferLength = 0x1000;
	const buffer = Buffer.alloc(bufferLength);
	let bufferOffset = 0;

	let currentOutSize = 0;
	let flags = 0;
	let mask = 1;
	while (currentOutSize < decompressedSize) {
		if (mask === 1) {
			flags = reader.uint8();
			mask = 0x80;
		} else {
			mask >>= 1;
		}

		if ((flags & mask) > 0) {
			const byte1 = reader.uint8();
			let length = byte1 >> 4;
			let disp = -1;
			if (length === 0) {
				const byte2 = reader.uint8();
				const byte3 = reader.uint8();
				length = (((byte1 & 0x0F) << 4) | (byte2 >> 4)) + 0x11;
				disp = (((byte2 & 0x0F) << 8) | byte3) + 0x1;
			} else if (length === 1) {
				const byte2 = reader.uint8();
				const byte3 = reader.uint8();
				const byte4 = reader.uint8();
				length = (((byte1 & 0x0F) << 12) | (byte2 << 4) | (byte3 >> 4)) + 0x111;
				disp = (((byte3 & 0x0F) << 8) | byte4) + 0x1;
			} else {
				const byte2 = reader.uint8();
				length = ((byte1 & 0xF0) >> 4) + 0x1;
				disp = (((byte1 & 0x0F) << 8) | byte2) + 0x1;
			}

			if (disp > currentOutSize) {
				throw new Error(`error reading lz11 data: disp=${disp}, bytesWritten=0x${currentOutSize.toString(16)} before 0x${reader.getPosition().toString(16)} with indicator 0x${(byte1 >> 4).toString(16)}`);
			}

			let bufferIdx = bufferOffset + bufferLength - disp;
			for (let i = 0; i < length; i++) {
				const next = buffer[bufferIdx % bufferLength];
				bufferIdx++;
				writer.uint8(next);
				buffer[bufferOffset] = next;
				bufferOffset = (bufferOffset + 1) % bufferLength;
			}
			currentOutSize += length;
		} else {
			const next = reader.uint8();
			writer.uint8(next);
			currentOutSize++;
			buffer[bufferOffset] = next;
			bufferOffset = (bufferOffset + 1) % bufferLength;
		}
	}

	if (decompressedSize !== writer.getSize()) {
		// TODO: error?
	}

	return writer.getBuffer();
}

// src: https://github.com/Barubary/dsdecmp/blob/master/CSharp/DSDecmp/Formats/Nitro/LZ10.cs
export function decompressLZ10(reader: IHiBufferReader) {
	const writer = createWriter();

	const type = reader.uint8();
	if (type !== 0x10) { throw new Error('invaid lz10 archive'); }// TODO: check

	let sizeBytes = reader.bytes(3);
	let decompressedSize = (sizeBytes[0]
		| (sizeBytes[1] << 8)
		| (sizeBytes[2] << 16));

	if (decompressedSize === 0) {
		sizeBytes = reader.bytes(4);
		decompressedSize = (sizeBytes[0]
			| (sizeBytes[1] << 8)
			| (sizeBytes[2] << 16)
			| (sizeBytes[3] << 24));
	}

	const bufferLength = 0x1000;
	const buffer = Buffer.alloc(bufferLength);
	let bufferOffset = 0;

	let currentOutSize = 0;
	let flags = 0;
	let mask = 1;
	while (currentOutSize < decompressedSize) {
		if (mask === 1) {
			flags = reader.uint8();
			mask = 0x80;
		} else {
			mask >>= 1;
		}

		if ((flags & mask) > 0) {
			const byte1 = reader.uint8();
			const byte2 = reader.uint8();

			let length = byte1 >> 4;
			length += 3;
			let disp = ((byte1 & 0x0F) << 8) | byte2;
			disp += 1;

			if (disp > currentOutSize) {
				throw new Error(`error reading lz10 data: disp=${disp}, bytesWritten=0x${currentOutSize.toString(16)} before 0x${reader.getPosition().toString(16)} with indicator 0x${(byte1 >> 4).toString(16)}`);
			}

			let bufferIdx = bufferOffset + bufferLength - disp;
			for (let i = 0; i < length; i++) {
				const next = buffer[bufferIdx % bufferLength];
				bufferIdx++;
				writer.uint8(next);
				bufferOffset = (bufferOffset + 1) % bufferLength;
			}

			currentOutSize += length;
		} else {
			const next = reader.uint8();
			writer.uint8(next);
			currentOutSize++;
			buffer[bufferOffset] = next;
			bufferOffset = (bufferOffset + 1) % bufferLength;
		}
	}

	if (decompressedSize !== writer.getSize()) {
		// TODO: error?
	}
	
	return writer.getBuffer();
}

export function decompress(buffer: Buffer): Buffer | null {
	// TODO: figure out endian of reader?
	if (buffer.length === 0) {
		return buffer;
	} else if (buffer[0] === 0x10) {
		return decompressLZ10(createReader(buffer, 'LE'));
	} else if (buffer[0] === 0x11) {
		return decompressLZ11(createReader(buffer, 'LE'));
	} else {
		return null;
	}
}