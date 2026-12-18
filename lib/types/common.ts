export enum Offset {
    XS = 2,
    S = 5,
    M = 10,
    L = 15,
    XL = 25
}

export enum Spacing {
    S = 5,
    M = 10,
    L = 15,
    XL = 25
}

export enum Size {
    XS = 8,
    S = 20,
    M = 50,
    L = 100,
    XL = 150,
    XXL = 200
}

export enum Transition {
    FAST = 200,
    FASTER = 300,
    NORMAL = 500,
    SLOWER = 700,
    SLOW = 1000
}

export type Margin = {
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
};

export type ListItem<P = object, V = string> = {
    name: string;
    value: V;
    payload?: P;
};

export type Action<P = object, V = string> = ListItem<P, V> & {
    onAct: () => (void | Promise<void>);
};
