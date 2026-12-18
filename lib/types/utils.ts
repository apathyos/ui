import { Accessor } from 'gnim';
import { Any } from '@apathyos/shared/types';

export type PropertyValue<T> = T | Accessor<T>;

export type Classes<T extends string> = {
    [K in T]?: PropertyValue<string>;
};

export type Children = Any;

export type UnpackAccessor<T> = T extends Accessor<infer R> ? R : T;
export type UnpackAccessorProps<T extends object, P extends keyof T> = {
    [K in keyof T]: K extends P ? UnpackAccessor<T[K]> : never;
};

export type Reactive<T> = T extends object ? {
    [K in keyof T]: PropertyValue<NonNullable<T[K]>>;
} : PropertyValue<T>;

export type ReactiveSome<T extends object, K extends keyof T> = {
    [P in keyof T]: P extends K ? PropertyValue<NonNullable<T[P]>> : T[P];
};

export type ReactiveExcept<T extends object, K extends keyof T> = {
    [P in keyof T]: P extends K ? T[P] : PropertyValue<NonNullable<T[P]>>;
};
