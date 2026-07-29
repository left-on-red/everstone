export {}

declare global {
	type Nullable<T> = T | null;
	type Enum<T> = T[keyof T];
	type AtLeastOne<T, U = { [K in keyof T]: Pick<T, K> }> = Partial<T> & U[keyof U]
	type Constructor<T> = new(...args: any) => T;

	interface Map<K, V> {
		has<P extends K>(k: P): this is { get(p: P): V } & this;
	}
}