import { Gtk } from 'ags/gtk4';
import cn from 'classnames';
import { updateAccessor } from '@utils/misc';
import { ButtonBase, IButtonBase } from '@base/ButtonBase';

export interface ISymbolButton extends IButtonBase {};

export function SymbolButton(props: ISymbolButton) {
    const { halign = Gtk.Align.CENTER, classes } = props;

    return (
        <ButtonBase
            {...props}
            halign={halign}
            classes={{
                root: updateAccessor(classes?.root, (root) => cn(root, 'symbol-button')),
            }}
        />
    );
}
