import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Card } from '@/components/common/Card';
import { ImageUpload } from '@/components/common/ImageUpload';
import { PageTransition } from '@/components/common/PageTransition';
import { ROLE_LABELS } from '@/constants';
import { filesService } from '@/services/misc.service';
import { useAuthStore } from '@/stores/authStore';
import { getErrorMessage } from '@/utils/errors';
import { initials } from '@/utils/format';

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const [avatarId, setAvatarId] = useState<number | null>(() => {
    try {
      const v = localStorage.getItem('avatarFileId');
      return v ? Number(v) : null;
    } catch {
      return null;
    }
  });

  const upload = useMutation({
    mutationFn: (blob: Blob) => filesService.upload(blob, 'avatar.png'),
    onSuccess: (file) => {
      setAvatarId(file.id);
      try {
        localStorage.setItem('avatarFileId', String(file.id));
      } catch {
        /* ignore */
      }
      toast.success('Аватар оновлено');
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  if (!user) return null;
  return (
    <PageTransition>
      <h1 className="mb-4 text-2xl font-bold">Профіль</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="flex items-center gap-4">
          {avatarId ? (
            <img
              src={filesService.url(avatarId)}
              alt="Аватар"
              className="size-20 rounded-full object-cover"
            />
          ) : (
            <div className="flex size-20 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-700">
              {initials(user.name)}
            </div>
          )}
          <div>
            <p className="text-lg font-semibold">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-sm">{ROLE_LABELS[user.role]}</p>
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold">Новий аватар</h2>
          <ImageUpload onUpload={(blob) => upload.mutate(blob)} isLoading={upload.isPending} />
        </Card>
      </div>
    </PageTransition>
  );
}
