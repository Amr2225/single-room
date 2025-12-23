import { useMutation } from '@tanstack/react-query'
import { auth } from '@/apiService/auth'
import type { ISignInDto } from '@repo/shared-types'
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function useLogin() {
    const router = useRouter();

    return useMutation({
        mutationFn: async (data: ISignInDto) => {
            await auth.signIn(data.email, data.password);
        },
        onSuccess: () => {
            toast.success('Login successful');
            router.replace("/dashboard");
        },
        onError: (error) => {
            toast.error(error.message);
        },
    })
}
