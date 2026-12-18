import { Gtk } from 'ags/gtk4';
import { FCProps } from 'gnim';
import { Any } from '@apathyos/shared/types';
import { Children } from '#types/utils';
import { IListBase } from '@base/ListBase';
import { ListItemBase } from '@base/ListItemBase';
import { IList } from '../..';

export function BaseListAdapter<T extends IListBase>(Component: (props: FCProps<Gtk.ScrolledWindow, T>) => Children) {
    return (props: FCProps<Gtk.ScrolledWindow, Omit<T, 'render'>> & { getItem: IList['getItem'] }) => (
        <Component {...props as Any} render={value => <ListItemBase item={props.getItem(value)} />} />
    );
}
