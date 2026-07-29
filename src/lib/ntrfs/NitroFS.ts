import { createReader, type IHiBufferReader } from '@/lib/hibyte';
import { normalize } from 'node:path';

export interface IFNT {
	magic: 'FNT' | 'BTNF';
	start: number;
	length: number;
	data: Map<number, IFNTData>;
}

export interface IFNTData {
	id: number;
	parentId: Nullable<number>;
	name: string;
	firstFileId: number;
	fileNames: string[];
}

export function readFNT(buffer: Buffer) {
	if (buffer.length < 16) {
		throw new Error(`invalid FNT header size: ${buffer.length}`);
	} else if (buffer.length === 16) {
		return new Map<number, IFNTData>();
	}

	const fnt = createReader(buffer, 'LE');
	const directories = new Map<number, IFNTData>();

	function getDirectory(data: Omit<IFNTData, | 'firstFileId' | 'fileNames'>) {
		let offset = 8 * (data.id & 0xFFF);
		const entryOffset = fnt.uint32(offset);
		if (entryOffset > buffer.length - 1) { return; }

		offset += 4;
		const firstFileId = fnt.uint16(offset);
		offset = entryOffset;

		const currentData: IFNTData = {
			...data,
			firstFileId,
			fileNames: [],
		}
		directories.set(data.id, currentData);
		while (true) {
			const control = fnt.uint8(offset);
			offset += 1;
			if (control === 0) { break; }

			const length = control & 0x7F;
			const isDirectory = control & 0x80;

			const name = fnt.string(length, 'ascii', offset);
			offset += length;

			if (isDirectory) {
				const id = fnt.uint16(offset);
				offset += 2;
				getDirectory({
					id,
					parentId: currentData.id,
					name,
				});
			} else {
				currentData.fileNames.push(name);
			}
		}
	}
	
	getDirectory({
		id: 0xF000,
		parentId: null,
		name: '',
	});

	return directories;
}

export interface IFAT {
	magic: 'FAT' | 'BTAF';
	start: number;
	length: number;
	data: IFATData[];
}

export interface IFATData {
	directoryId: number;
	start: number;
	length: number;
}

export function readFAT(buffer: Buffer, fnt: Map<number, IFNTData>) {
	const fat = createReader(buffer, 'LE');
	const data: IFATData[] = [];
	const firstIds = new Map<number, number>();
	for (const [directoryId, fntEntry] of fnt) {
		firstIds.set(fntEntry.firstFileId, directoryId);
	}

	const count = buffer.length / 8;
	let directoryId = 0x000;
	for (let i = 0; i < count; i++) {
		if (firstIds.has(i)) {
			directoryId = firstIds.get(i);
		}
		const start = fat.uint32();
		const end = fat.uint32();
		data.push({
			directoryId,
			start: start,
			length: end - start,
		});
	}

	return data;
}

export interface INTRDirectory {
	id: number;
	parentId: Nullable<number>;
	name: string;
	directories: { id: number, name: string, }[];
	files: { id: number, name: string, }[];
}

export interface INTRFile {
	id: number;
	directoryId: number;
	name: string;
	buffer: Buffer
}

export class NitroFS {
	reader: IHiBufferReader;
	anchor: number;
	fnt: IFNT;
	fat: IFAT;

	constructor(reader: IHiBufferReader, anchor: number, fnt: IFNT, fat: IFAT) {
		this.reader = reader;
		this.anchor = anchor;
		this.fnt = fnt;
		this.fat = fat;
	}

	getFile(identifier: number | string): Nullable<INTRFile> {
		if (typeof identifier === 'number') {
			if (0 > identifier ||  identifier > this.fat.data.length - 1) { return null; }
			const data = this.fat.data[identifier];
			const directory = this.fnt.data.get(data.directoryId) ?? null;
			const name = directory === null ? '' : directory.fileNames[identifier - directory.firstFileId];
			return {
				id: identifier,
				directoryId: data.directoryId,
				name,
				buffer: this.reader.bytes(data.length, this.anchor + data.start),
			}
		} else {
			let path = normalize(identifier).replaceAll('\\', '/');
			if (!path.startsWith('/')) {
				path = '/' + path;
			}
			if (path.endsWith('/')) {
				path = path.substring(0, path.length - 1);
			}
			const segments = path.split('/');

			const fileName = segments[segments.length - 1];
			const directoryPath = segments.slice(0, segments.length - 1).join('/');
			const directoryInfo = this.getDirectory(directoryPath);
			if (directoryInfo === null) { return null; }

			const index = directoryInfo.files.findIndex(x => x.name === fileName);
			if (index === -1) { return null; }

			return this.getFile(directoryInfo.files[index].id);
		}
	}
	
	getDirectory(identifier: number | string): Nullable<INTRDirectory> {
		if (this.fnt.data.size === 0) { return null; }
		if (typeof identifier === 'number') {
			if (!this.fnt.data.has(identifier)) { return null; }
			const data = this.fnt.data.get(identifier);
			return {
				id: data.id,
				parentId: data.parentId,
				name: data.name,
				directories: this.fnt.data.values().filter(x => x.parentId === data.id).map(x => ({ id: x.id, name: x.name, })).toArray(),
				files: data.fileNames.map((x, i) => ({ id: data.firstFileId + i, name: x, })),
			}
		} else {
			let path = identifier === '' ? '/' : normalize(identifier).replaceAll('\\', '/');
			if (!path.startsWith('/')) {
				path = '/' + path;
			}
			if (path.endsWith('/')) {
				path = path.substring(0, path.length - 1);
			}

			const segments = path.split('/');
			let parentId: Nullable<number> = null;
			for (let i = 0; i < segments.length; i++) {
				const children = this.fnt.data.values().filter(x => x.parentId === parentId).toArray();
				let foundChild: Nullable<IFNTData> = null;
				for (const child of children) {
					if (child.name === segments[i]) {
						foundChild = child;
						break;
					}
				}

				if (foundChild === null) {
					return null;
				} else if (i === segments.length - 1) {
					return this.getDirectory(foundChild.id);
				} else {
					parentId = foundChild.id;
				}
			}
			return null;
		}
	}
}