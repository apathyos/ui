import { Gtk } from 'ags/gtk4';
import cn from 'classnames';
import { Spacing } from '#types/common';
import { Classes } from '#types/utils';
import { updateAccessor } from '@utils/misc';
import { IModalBase, ModalBase } from '@base/ModalBase';

export interface IModal extends IModalBase {
    classes?: Classes<'title' | 'button' | 'close'> & IModalBase['classes'];
}

export function Modal(props: IModal) {
    const { spacing, classes, ...baseProps } = props;

    return (
        <ModalBase
            {...baseProps}
            classes={{
                ...classes,
                root: updateAccessor(classes?.root, root => cn(root, 'modal'))
            }}
        >
            <box
                orientation={Gtk.Orientation.VERTICAL}
                spacing={spacing ?? Spacing.XL}
                class="modal-content-container"
                hexpand
                vexpand
            >
                {props.children}
            </box>
        </ModalBase>
    );
}
