import { Dialog, ToonButton } from '@datn/ui';

export function ConnectionError({
  message,
  onClose,
  onRetry,
}: {
  message: string | null;
  onClose: () => void;
  onRetry?: () => void;
}) {
  if (!message) return null;
  return (
    <Dialog
      open
      theme="toon"
      size="sm"
      className="[&>footer]:bg-toon-coral"
      title="Lỗi kết nối"
      description={message}
      onClose={onClose}
      footer={
        <ToonButton variant="secondary" onClick={onRetry ?? onClose}>
          {onRetry ? 'Thử lại' : 'Đã hiểu'}
        </ToonButton>
      }
    />
  );
}
