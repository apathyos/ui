import { Gtk } from 'ags/gtk4';
import { With } from 'gnim';
import { Spacing } from '#types/common';
import { PropertyValue } from '#types/utils';
import { toAccessor } from '@utils/misc';
import {
    NOTIFICATION_TOAST_MAX_BODY_WIDTH_CHARS,
    NOTIFICATION_TOAST_MAX_SUMMARY_WIDTH_CHARS,
    NOTIFICATION_TOAST_MAX_TITLE_WIDTH_CHARS,
} from '../constants';
import { AlbumCoverSize } from '../../AlbumCover/types';
import { AlbumCover } from '../../AlbumCover';
import { Notification } from '../../Notification/Notification';
import { SongMetaLabel } from '../../SongMetaLabel';
import { INotificationToastBase, NotificationToastVariant } from '../types';

export interface INotificationMultimediaToast extends Omit<INotificationToastBase, 'title' | 'summary' | 'body'> {
    variant: NotificationToastVariant.MULTIMEDIA;
    image?: PropertyValue<string>;
}

export function NotificationMulimediaToast(props: INotificationMultimediaToast) {
    const { image, onClose } = props;

    return (
        <Notification
            body={
                <box orientation={Gtk.Orientation.HORIZONTAL} spacing={Spacing.L}>
                    <AlbumCover file={image} size={AlbumCoverSize.S} />
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={Spacing.S}>
                        <SongMetaLabel label={'label'} />
                        <With value={toAccessor('album')}>{
                            (album: string) => album && <SongMetaLabel label={album} />
                        }</With>
                        <SongMetaLabel label={'artist'} />
                    </box>
                </box>
            }
            onClose={onClose}
            closable
            expandable={false}
            maxTitleWidthChars={NOTIFICATION_TOAST_MAX_TITLE_WIDTH_CHARS}
            maxSummaryWidthChars={NOTIFICATION_TOAST_MAX_SUMMARY_WIDTH_CHARS}
            maxBodyWidthChars={NOTIFICATION_TOAST_MAX_BODY_WIDTH_CHARS}
        />
    );
}
