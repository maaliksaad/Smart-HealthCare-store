'use client';

import React from 'react';
import { Chatbot } from '@/components/chat/Chatbot';
import { Toaster } from 'react-hot-toast';
import { ReduxProvider } from '@/store/provider';
import { ServerWarningModal } from '@/components/modals/ServerWarningModal';

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ReduxProvider>
            <Toaster position="top-center" />
            <ServerWarningModal />
            {children}
            <Chatbot />
        </ReduxProvider>
    );
}
