import { Accessor, createComputed, createState, onCleanup } from 'gnim';
import { isEqual } from 'lodash';
import { PropertyValue } from '#types/utils';
import { isAccessor } from './typeguards';

export const toAccessor = <T>(value: Accessor<T> | T) => {
    if (isAccessor(value)) {
        return value;
    }

    return new Accessor<T>(() => value);
};

export const updateAccessor = <T, R>(
    value: PropertyValue<T> | undefined,
    cb: (value: T | undefined, get: <V>(signal: PropertyValue<V>) => V) => R,
) => {
    return createComputed((get) => cb(get(toAccessor(value)), <V>(signal: PropertyValue<V>) => get(toAccessor(signal))));
};

export const unpackAccessor = <T>(value: PropertyValue<T>, reactive = false) => {
    if (value instanceof Accessor) {
        return reactive ? toAccessor(value)() : toAccessor(value).peek();
    }

    return value;
};

export const stableAccessor = <T, R = undefined>(value: PropertyValue<T>, opts?: {
    deep?: boolean;
    compose?: (value: T) => R;
}): R extends undefined ? PropertyValue<T> : PropertyValue<R> => {
    const { deep = true, compose = (value: T) => unpackAccessor(value) } = opts ?? {};

    const [prevValue, setPrevValue] = createState(unpackAccessor(value));
    const [result, setResult] = createState(compose(unpackAccessor(value)));

    const sub = toAccessor(value).subscribe(() => {
        const newValue = unpackAccessor(value);

        const composedPrevValue = compose(unpackAccessor(prevValue));
        const composedNewValue = compose(newValue);

        if (!deep ? composedPrevValue !== composedNewValue : !isEqual(composedPrevValue, composedNewValue)) {
            setPrevValue(newValue);
            setResult(composedNewValue);
        }
    });

    onCleanup(() => sub());

    return result as R extends undefined ? PropertyValue<T> : PropertyValue<R>;
};
