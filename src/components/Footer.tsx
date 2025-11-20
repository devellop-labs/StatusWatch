// src/components/Footer.tsx
import FooterAuth from '../components/FooterAuth';
import FooterDefault from '../components/FooterDefault';
import { useAuth } from '../auth/useAuth';

export default function Footer() {
    const { isAdmin } = useAuth();

    return (
        <>
            <footer className="border-b border-slate-700/50 bg-slate-900">
                {isAdmin ? <FooterAuth /> : <FooterDefault />}

                <div className="border-t border-slate-700 pt-6 text-center">
                    <p className="text-xs text-slate-500">
                        © {new Date().getFullYear()} Devellop Labs, Inc. All rights reserved.
                    </p>
                </div>
            </footer>
        </>
    );
}