export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white py-12">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold tracking-tighter text-slate-900">
                            FLO<span className="text-primary">.</span>
                        </span>
                        <span className="text-sm text-slate-500">
                            © 2024 Flo Software Inc.
                        </span>
                    </div>

                    <div className="flex gap-6 text-sm text-slate-500">
                        <a href="#" className="hover:text-primary transition-colors">
                            Terms
                        </a>
                        <a href="#" className="hover:text-primary transition-colors">
                            Privacy
                        </a>
                        <a href="#" className="hover:text-primary transition-colors">
                            Contact
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
