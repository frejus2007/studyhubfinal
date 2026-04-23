// --- Dépendances ---
// On utilise le lien CDN pour l'import ES Module, ce qui résout l'erreur de build.
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

// --- Configuration de Supabase ---
// **MODIFIEZ CES DEUX LIGNES AVEC VOS CLÉS SUPABASE**
const supabaseUrl = 'https://yqfapharnqaakvmlddsz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlxZmFwaGFybnFhYWt2bWxkZHN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkxNjk3MDgsImV4cCI6MjA4NDc0NTcwOH0.oz-fC4iLRA5WaOfS7ZGFEfgo0Qif8dQu60KKixrgUGQ';
const supabase = createClient(supabaseUrl, supabaseKey);

// --- Style pour les animations personnalisées ---
const AnimationStyles = () => (
    <style>{`
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
        .animate-scale-in { animation: scaleIn 0.4s ease-out forwards; }
        .animate-slide-in-left { animation: slideInLeft 0.5s ease-out forwards; }
    `}</style>
);

// --- Icônes (Composants SVG) ---
const HomeIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const FileIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>;
const ChatIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;
const UserIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const UsersIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const OnlineIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>;
const AdminIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;
const LogoutIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" x2="9" y1="12" y2="12"></line></svg>;
const DownloadIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>;
const SendIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;
const MenuIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const BackIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const AppLogo = () => <svg height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>;
const SunIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const MoonIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const TrashIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>;
const PlusIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const CalendarIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
const BellIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const EventIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>;

// --- UI Components ---
const LoadingSpinner = () => <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-sky-500"></div>;
const SmallLoadingSpinner = () => <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>;
const MessageBox = ({ message, type, onDismiss }) => {
    if (!message) return null;
    const colors = type === 'error' 
        ? 'bg-red-100 dark:bg-red-900/30 border-red-500 text-red-700 dark:text-red-300' 
        : 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300';
    return (
        <div className={`p-4 my-4 border-l-4 rounded-r-md flex justify-between items-center animate-fade-in ${colors}`} role="alert">
            <p>{message}</p>
            {onDismiss && <button onClick={onDismiss} className="font-bold text-xl ml-4">&times;</button>}
        </div>
    );
};

// --- Composant Notifications (Toasts) ---
const TOAST_CONFIGS = {
    message: {
        bg: 'from-sky-500 to-blue-600',
        icon: ChatIcon,
        bar: 'bg-sky-300',
    },
    file: {
        bg: 'from-emerald-500 to-green-600',
        icon: FileIcon,
        bar: 'bg-emerald-300',
    },
    event: {
        bg: 'from-violet-500 to-purple-600',
        icon: EventIcon,
        bar: 'bg-violet-300',
    },
};

const Toast = ({ toast, removeToast }) => {
    const [progress, setProgress] = React.useState(100);
    const config = TOAST_CONFIGS[toast.type] || TOAST_CONFIGS.file;
    const Icon = config.icon;

    useEffect(() => {
        const duration = 5000;
        const interval = 50;
        const step = (interval / duration) * 100;
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev <= 0) { clearInterval(timer); return 0; }
                return prev - step;
            });
        }, interval);
        return () => clearInterval(timer);
    }, []);

    return (
        <div
            onClick={() => { if (toast.onClick) toast.onClick(); removeToast(toast.id); }}
            className={`relative min-w-[320px] max-w-sm rounded-xl shadow-2xl cursor-pointer overflow-hidden animate-slide-in-left
                bg-gradient-to-br ${config.bg} text-white
                transform transition-all duration-200 hover:scale-[1.02] hover:shadow-3xl`}
        >
            <div className="flex items-start gap-3 p-4 pr-10">
                <div className="p-2 bg-white/20 rounded-lg flex-shrink-0">
                    <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm leading-tight">{toast.title}</p>
                    <p className="text-xs opacity-90 mt-0.5 truncate">{toast.content}</p>
                </div>
            </div>
            <button
                onClick={(e) => { e.stopPropagation(); removeToast(toast.id); }}
                className="absolute top-3 right-3 w-5 h-5 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 text-white text-xs font-bold transition-colors"
            >
                ✕
            </button>
            {/* Barre de progression */}
            <div className="h-1 bg-white/20">
                <div
                    className={`h-full ${config.bar} transition-all duration-50 ease-linear`}
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
};

const ToastContainer = ({ toasts, removeToast }) => (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
        {toasts.map((toast) => (
            <div key={toast.id} className="pointer-events-auto">
                <Toast toast={toast} removeToast={removeToast} />
            </div>
        ))}
    </div>
);

// --- Authentication Page ---
const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); setMessage(''); setLoading(true);

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) throw error;
            } else {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: { data: { display_name: displayName } }
                });
                if (error) throw error;
                setMessage('Inscription réussie ! Un administrateur doit approuver votre compte.');
                setIsLogin(true);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex flex-col items-center justify-center p-4 transition-colors overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-sky-100 via-transparent to-slate-200 dark:from-sky-900/20 dark:to-slate-900/50 -z-1"></div>
            <div className="flex items-center gap-3 mb-8 text-3xl font-bold text-slate-800 dark:text-slate-200 animate-fade-in-up" style={{animationDelay: '100ms'}}>
                <AppLogo />
                <h1>Study Hub</h1>
            </div>
            <div className="bg-white/70 dark:bg-slate-800/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md animate-fade-in-up" style={{animationDelay: '200ms'}}>
                <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-6">{isLogin ? 'Connexion' : 'Inscription'}</h2>
                {error && <MessageBox message={error} type="error" onDismiss={() => setError('')} />}
                {message && <MessageBox message={message} type="success" onDismiss={() => setMessage('')} />}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLogin && (
                        <div className="opacity-0 animate-fade-in" style={{animationDelay: '300ms'}}>
                            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-2">Nom d'utilisateur</label>
                            <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-slate-800 dark:text-slate-200" required />
                        </div>
                    )}
                    <div className="opacity-0 animate-fade-in" style={{animationDelay: '400ms'}}>
                        <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-2">Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-slate-800 dark:text-slate-200" required />
                    </div>
                    <div className="opacity-0 animate-fade-in" style={{animationDelay: '500ms'}}>
                        <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-2">Mot de passe</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-slate-800 dark:text-slate-200" required />
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 opacity-0 animate-fade-in" style={{animationDelay: '600ms'}}>
                        <button type="submit" disabled={loading} className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-6 rounded-lg disabled:bg-sky-300 flex items-center justify-center transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 transform hover:scale-105 active:scale-95">
                            {loading && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>}
                            {isLogin ? 'Se connecter' : 'S\'inscrire'}
                        </button>
                        <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(!isLogin); setError(''); setMessage(''); }} className="font-semibold text-sm text-sky-500 hover:text-sky-700 dark:hover:text-sky-400 transition-colors">
                            {isLogin ? 'Créer un compte' : 'J\'ai déjà un compte'}
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
};

const PageTitle = ({ title, children }) => (
    <div className="mb-8 animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100">{title}</h1>
        {children && <p className="mt-2 text-slate-500 dark:text-slate-400">{children}</p>}
    </div>
);

const StatCard = ({ icon, label, value, delay }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg flex items-center space-x-4 animate-fade-in-up transform hover:-translate-y-1 transition-transform" style={{ animationDelay: `${delay * 100}ms` }}>
        <div className="bg-sky-100 dark:bg-sky-900/50 p-3 rounded-full">{icon}</div>
        <div>
            <p className="text-slate-500 dark:text-slate-400">{label}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{value}</p>
        </div>
    </div>
);


// --- Application Pages ---

const HomePage = ({ currentUser, onlineCount }) => {
    const [fileCount, setFileCount] = useState(0);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAllData = useCallback(async () => {
        setLoading(true);
        try {
            const [filesRes, eventsRes] = await Promise.all([
                supabase.from('files').select('id', { count: 'exact', head: true }),
                supabase.from('events').select('*').order('created_at', { ascending: false })
            ]);

            if (filesRes.error) throw filesRes.error;
            setFileCount(filesRes.count);

            if (eventsRes.error) throw eventsRes.error;
            setEvents(eventsRes.data);

        } catch (error) {
            console.error('Erreur de récupération des données:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAllData();
        const subscription = supabase.channel('homepage-updates')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'events' }, fetchAllData)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'files' }, fetchAllData)
            .subscribe();

        return () => supabase.removeChannel(subscription);
    }, [fetchAllData]);
    
    return (
        <div>
            <PageTitle title={`Bienvenue, ${currentUser.display_name} !`}>
                Voici un aperçu de l'activité sur la plateforme.
            </PageTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <StatCard icon={<FileIcon className="h-6 w-6 text-sky-500"/>} label="Fichiers Partagés" value={fileCount} delay={1} />
                <StatCard icon={<OnlineIcon className="h-6 w-6 text-sky-500"/>} label="En Ligne" value={onlineCount} delay={2} />
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                 <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Événements Récents</h2>
                 <div className="space-y-4">
                 {loading ? <LoadingSpinner/> : events.length > 0 ? events.map((event, index) => (
                    <div key={event.id} className="bg-white dark:bg-slate-800 p-5 rounded-lg shadow-md animate-slide-in-left" style={{ animationDelay: `${index * 100}ms`}}>
                        <div className="flex items-center gap-3 mb-2">
                           <CalendarIcon className="h-5 w-5 text-slate-400"/>
                           <h3 className="font-bold text-lg text-sky-600 dark:text-sky-400">{event.title}</h3>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">{event.content}</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-3 text-right">
                           Publié le {new Date(event.created_at).toLocaleDateString('fr-FR')}
                        </p>
                    </div>
                 )) : <p className="text-slate-500">Aucun événement pour le moment.</p>}
                 </div>
            </div>
        </div>
    );
};

const FilesPage = ({ currentUser }) => {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');
    const [downloading, setDownloading] = useState(null); // Pour suivre quel fichier est en cours de téléchargement

    const fetchFiles = useCallback(async () => {
        const { data, error } = await supabase.from('files').select('*').order('created_at', { ascending: false });
        if (error) {
            setError("Erreur de chargement des fichiers.");
            console.error(error);
        } else {
            setFiles(data);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        fetchFiles();
        const subscription = supabase.channel('public:files')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'files' }, fetchFiles)
            .subscribe();
        return () => supabase.removeChannel(subscription);
    }, [fetchFiles]);
    
    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        setError('');
        const cleanFileName = file.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9.\-_]/g, '_');
        const filePath = `${currentUser.id}/${Date.now()}-${cleanFileName}`;
        const { error: uploadError } = await supabase.storage.from('files').upload(filePath, file);
        if (uploadError) {
            setError(uploadError.message);
        } else {
            const { data: { publicUrl } } = supabase.storage.from('files').getPublicUrl(filePath);
            const { error: dbError } = await supabase.from('files').insert({ name: file.name, path: publicUrl, size: file.size, uploader_id: currentUser.id, uploader_name: currentUser.display_name });
            if (dbError) setError(dbError.message);
        }
        setUploading(false);
        e.target.value = null;
    };

    const handleDelete = async (file) => {
        if (window.confirm("Voulez-vous vraiment supprimer ce fichier ?")) {
            const { error: deleteError } = await supabase.from('files').delete().eq('id', file.id);
            if (deleteError) {
                setError(deleteError.message);
            } else {
                const pathParts = file.path.split('/files/');
                if (pathParts.length > 1) {
                    const filePathInBucket = decodeURIComponent(pathParts[1]);
                    await supabase.storage.from('files').remove([filePathInBucket]);
                }
            }
        }
    };

    // --- NOUVELLE FONCTION DE TÉLÉCHARGEMENT ---
    const handleDownload = async (file) => {
        setDownloading(file.id); // Indique qu'on commence le téléchargement de ce fichier
        try {
            // On récupère le contenu du fichier depuis son URL
            const response = await fetch(file.path);
            const blob = await response.blob(); // On le transforme en "blob" (un objet fichier)
            
            // On crée un lien temporaire en mémoire
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = file.name; // On lui donne le nom original du fichier
            
            // On simule un clic sur ce lien pour lancer le téléchargement
            document.body.appendChild(link);
            link.click();
            
            // On nettoie en supprimant le lien temporaire
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);

        } catch (err) {
            setError("Échec du téléchargement.");
            console.error("Download error:", err);
        } finally {
            setDownloading(null); // On a fini le téléchargement
        }
    };

    return (
        <div>
            <PageTitle title="Fichiers Partagés">Uploadez et téléchargez des documents importants pour vos études.</PageTitle>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md mb-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Uploader un nouveau fichier</label>
                <div className="flex items-center space-x-4">
                    <input type="file" onChange={handleUpload} disabled={uploading} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100 dark:file:bg-sky-900/50 dark:file:text-sky-300 dark:hover:file:bg-sky-900" />
                    {uploading && <SmallLoadingSpinner />}
                </div>
            </div>
            {error && <MessageBox message={error} type="error" onDismiss={() => setError('')} />}
            
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                {loading ? <div className="p-8 flex justify-center"><LoadingSpinner /></div> : (
                <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                    {files.length === 0 ? (
                        <li className="p-4 text-center text-slate-500">Aucun fichier n'a été partagé pour le moment.</li>
                    ) : files.map((file, index) => (
                        <li key={file.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors animate-slide-in-left" style={{ animationDelay: `${index * 50}ms`}}>
                            <div className="flex items-center gap-4 mb-2 sm:mb-0">
                                <FileIcon className="w-6 h-6 text-sky-500 flex-shrink-0" />
                                <div>
                                    <p className="font-semibold text-slate-800 dark:text-slate-200">{file.name}</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Par {file.uploader_name} • {(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2 self-end sm:self-center">
                                <button onClick={() => handleDownload(file)} disabled={downloading === file.id} className="p-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-full transition-colors disabled:opacity-50">
                                    {downloading === file.id ? <SmallLoadingSpinner /> : <DownloadIcon />}
                                </button>
                                {(currentUser.id === file.uploader_id || currentUser.role === 'admin') && (
                                    <button onClick={() => handleDelete(file)} className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full transition-colors"><TrashIcon /></button>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
                )}
            </div>
        </div>
    );
};

const ChatPage = ({ currentUser }) => {
    const [users, setUsers] = useState([]);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [activeChat, setActiveChat] = useState({ id: 'public_chat', name: 'Général' });
    const [loadingMessages, setLoadingMessages] = useState(true);
    const messagesEndRef = useRef(null);

    // Récupère la liste des autres utilisateurs pour les messages privés
    useEffect(() => {
        const fetchUsers = async () => {
            const { data, error } = await supabase
                .from('profiles')
                .select('id, display_name')
                .eq('status', 'approved')
                .neq('id', currentUser.id);
            if (!error) setUsers(data);
        };
        fetchUsers();
    }, [currentUser.id]);

    // Fait défiler la vue vers le message le plus récent
    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);
    
    // Cet effet se déclenche chaque fois que l'utilisateur change de conversation
    useEffect(() => {
        const fetchInitialMessages = async () => {
            setLoadingMessages(true);
            const { data, error } = await supabase
                .from('messages')
                .select('*')
                .eq('chat_id', activeChat.id)
                .order('created_at', { ascending: true });

            if (error) {
                console.error("Erreur de chargement des messages:", error);
                setMessages([]);
            } else {
                setMessages(data || []);
            }
            setLoadingMessages(false);
        };

        fetchInitialMessages();

        const channel = supabase.channel(`chat-room-${activeChat.id}`)
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages',
                    filter: `chat_id=eq.${activeChat.id}`,
                },
                (payload) => {
                    setMessages((currentMessages) => {
                        if (currentMessages.some(msg => msg.id === payload.new.id)) {
                            return currentMessages;
                        }
                        return [...currentMessages, payload.new];
                    });
                }
            )
            .subscribe();
        
        return () => {
            supabase.removeChannel(channel);
        };
    }, [activeChat.id]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        const textToSend = newMessage.trim();
        if (textToSend === '') return;

        setNewMessage('');

        const { error } = await supabase.from('messages').insert({
            chat_id: activeChat.id,
            user_id: currentUser.id,
            user_name: currentUser.display_name,
            text: textToSend,
        });

        if (error) {
            console.error("Erreur lors de l'envoi du message:", error);
            setNewMessage(textToSend);
        }
    };
    
    const getPrivateChatId = (otherUserId) => {
        return [currentUser.id, otherUserId].sort().join(':');
    };

    return (
        <div className="flex flex-col md:flex-row h-full max-h-[calc(100vh-6rem)] gap-6">
             {/* Colonne des conversations */}
             <div className="w-full md:w-1/3 bg-white dark:bg-slate-800 rounded-lg shadow-lg p-4 flex flex-col animate-fade-in-up">
                <h2 className="text-xl font-bold mb-4 border-b pb-2 border-slate-200 dark:border-slate-700">Conversations</h2>
                <ul className="space-y-2 overflow-y-auto">
                    <li 
                        onClick={() => setActiveChat({ id: 'public_chat', name: 'Général' })}
                        className={`p-3 rounded-lg cursor-pointer transition-all ${activeChat.id === 'public_chat' ? 'bg-sky-500 text-white shadow-md' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                        💬 Général
                    </li>
                    {users.map(user => (
                        <li key={user.id}
                            onClick={() => setActiveChat({ id: getPrivateChatId(user.id), name: user.display_name })}
                            className={`p-3 rounded-lg cursor-pointer transition-all ${activeChat.id === getPrivateChatId(user.id) ? 'bg-sky-500 text-white shadow-md' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                           👤 {user.display_name}
                        </li>
                    ))}
                </ul>
             </div>

             {/* Fenêtre de chat active */}
             <div className="w-full md:w-2/3 bg-white dark:bg-slate-800 rounded-lg shadow-lg flex flex-col animate-fade-in-up" style={{animationDelay: '100ms'}}>
                 <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold">{activeChat.name}</h2>
                 </div>
                 <div className="flex-1 p-4 overflow-y-auto space-y-4">
                     {loadingMessages ? (
                        <div className="flex justify-center items-center h-full"><LoadingSpinner /></div>
                     ) : messages.length > 0 ? (
                        messages.map((msg) => (
                         <div key={msg.id} className={`flex items-end gap-2 animate-fade-in-up ${msg.user_id === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                              <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.user_id === currentUser.id ? 'bg-sky-500 text-white rounded-br-none' : 'bg-slate-200 dark:bg-slate-700 rounded-bl-none'}`}>
                                   <p className={`text-xs font-bold mb-1 ${msg.user_id === currentUser.id ? 'text-sky-200' : 'text-sky-500'}`}>
                                       {msg.user_name}
                                   </p>
                                  <p style={{ overflowWrap: 'break-word' }}>{msg.text}</p>
                                </div>
                         </div>
                        ))
                     ) : (
                        <div className="text-center text-slate-500 pt-10">Commencez la conversation !</div>
                     )}
                     <div ref={messagesEndRef} />
                 </div>
                 <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-700 flex items-center gap-2">
                     <input 
                         type="text"
                         value={newMessage}
                         onChange={(e) => setNewMessage(e.target.value)}
                         placeholder="Écrivez un message..."
                         className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500"
                     />
                     <button type="submit" className="bg-sky-500 text-white p-3 rounded-full hover:bg-sky-600 transition-all transform hover:scale-110 disabled:bg-sky-300" disabled={!newMessage.trim()}>
                         <SendIcon className="h-5 w-5"/>
                     </button>
                 </form>
             </div>
        </div>
    );
};
const ProfilePage = ({ currentUser, fetchProfile }) => {
    const [displayName, setDisplayName] = useState(currentUser.display_name);
    const [email, setEmail] = useState(currentUser.email);
    const [newPassword, setNewPassword] = useState('');
    const [loading, setLoading] = useState({ info: false, email: false, password: false });
    const [message, setMessage] = useState('');

    const handleInfoUpdate = async (e) => {
        e.preventDefault();
        setLoading(prev => ({...prev, info: true}));
        const { error } = await supabase.from('profiles').update({ display_name: displayName }).eq('id', currentUser.id);
        if (error) {
            setMessage({ type: 'error', text: error.message });
        } else {
            setMessage({ type: 'success', text: 'Nom d\'utilisateur mis à jour !' });
            fetchProfile(); // Met à jour le profil globalement
        }
        setLoading(prev => ({...prev, info: false}));
    };

    const handleEmailUpdate = async (e) => {
        e.preventDefault();
        setLoading(prev => ({...prev, email: true}));
        const { error } = await supabase.auth.updateUser({ email: email });
        if (error) {
            setMessage({ type: 'error', text: error.message });
        } else {
            setMessage({ type: 'success', text: 'Email mis à jour. Veuillez vérifier votre nouvelle adresse.' });
        }
        setLoading(prev => ({...prev, email: false}));
    };

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        setLoading(prev => ({...prev, password: true}));
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) {
            setMessage({ type: 'error', text: error.message });
        } else {
            setMessage({ type: 'success', text: 'Mot de passe mis à jour avec succès !' });
            setNewPassword('');
        }
        setLoading(prev => ({...prev, password: false}));
    };

    return (
        <div>
            <PageTitle title="Votre Profil">
                Gérez vos informations personnelles et de connexion.
            </PageTitle>

            {message && <MessageBox message={message.text} type={message.type} onDismiss={() => setMessage('')} />}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Informations générales */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg animate-fade-in-up">
                    <h3 className="text-xl font-bold mb-4">Informations</h3>
                    <form onSubmit={handleInfoUpdate} className="space-y-4">
                        <div>
                            <label className="block font-semibold mb-1">Nom d'utilisateur</label>
                            <input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)} className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500" />
                        </div>
                        <button type="submit" disabled={loading.info} className="bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600 w-full flex justify-center items-center">
                            {loading.info ? <SmallLoadingSpinner/> : "Mettre à jour le nom"}
                        </button>
                    </form>
                </div>

                 {/* Changer l'email */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    <h3 className="text-xl font-bold mb-4">Email de connexion</h3>
                    <form onSubmit={handleEmailUpdate} className="space-y-4">
                        <div>
                            <label className="block font-semibold mb-1">Email</label>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500" />
                        </div>
                        <button type="submit" disabled={loading.email} className="bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600 w-full flex justify-center items-center">
                             {loading.email ? <SmallLoadingSpinner/> : "Mettre à jour l'email"}
                        </button>
                    </form>
                </div>
                
                 {/* Changer le mot de passe */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg animate-fade-in-up lg:col-span-2" style={{ animationDelay: '200ms' }}>
                    <h3 className="text-xl font-bold mb-4">Changer le mot de passe</h3>
                    <form onSubmit={handlePasswordUpdate} className="space-y-4">
                        <div>
                            <label className="block font-semibold mb-1">Nouveau mot de passe</label>
                            <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="••••••••" />
                        </div>
                        <button type="submit" disabled={loading.password || newPassword.length < 6} className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 w-full flex justify-center items-center disabled:bg-red-300">
                           {loading.password ? <SmallLoadingSpinner/> : "Mettre à jour le mot de passe"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
const AdminPage = () => {
    const [view, setView] = useState('users'); // 'users' or 'events'
    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [newEvent, setNewEvent] = useState({ title: '', content: '' });

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [usersRes, eventsRes] = await Promise.all([
                supabase.from('profiles').select('*').order('created_at', { ascending: false }),
                supabase.from('events').select('*').order('created_at', { ascending: false })
            ]);
            if (usersRes.error) throw usersRes.error;
            setUsers(usersRes.data);
            if (eventsRes.error) throw eventsRes.error;
            setEvents(eventsRes.data);
        } catch(err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
        const subscription = supabase.channel('admin-updates')
            .on('postgres_changes', { event: '*', schema: 'public' }, fetchData)
            .subscribe();
        return () => supabase.removeChannel(subscription);
    }, [fetchData]);

    const handleStatusChange = async (userId, newStatus) => {
        await supabase.from('profiles').update({ status: newStatus }).eq('id', userId);
    };

    const handleEventSubmit = async (e) => {
        e.preventDefault();
        await supabase.from('events').insert({ title: newEvent.title, content: newEvent.content });
        setNewEvent({ title: '', content: '' }); // reset form
    };

    const handleEventDelete = async (eventId) => {
        await supabase.from('events').delete().eq('id', eventId);
    };

    // --- LOGIQUE AMÉLIORÉE ---
    // On sépare les utilisateurs en attente des autres
    const pendingUsers = users.filter(u => u.status === 'pending');
    const managedUsers = users.filter(u => u.status !== 'pending');
    const approvedUsersCount = users.filter(u => u.status === 'approved').length;

    // Un composant réutilisable pour afficher une table d'utilisateurs
    const UsersTable = ({ userList }) => (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-auto">
            <table className="w-full text-left">
                <thead className="border-b border-slate-200 dark:border-slate-700">
                    <tr>
                        <th className="p-4">Nom</th>
                        <th className="p-4 hidden sm:table-cell">Email</th>
                        <th className="p-4">Statut</th>
                        <th className="p-4">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {userList.map(user => (
                        <tr key={user.id} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                            <td className="p-4 font-semibold">{user.display_name}</td>
                            <td className="p-4 text-slate-500 hidden sm:table-cell">{user.email}</td>
                            <td className="p-4">
                                <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                                    user.status === 'approved' ? 'bg-green-100 text-green-800' : 
                                    user.status === 'banned' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                }`}>{user.status}</span>
                            </td>
                            <td className="p-4 flex flex-col sm:flex-row gap-2">
                                <button onClick={() => handleStatusChange(user.id, 'approved')} className="text-xs bg-green-500 text-white py-1 px-2 rounded disabled:bg-green-200" disabled={user.status === 'approved'}>Approuver</button>
                                <button onClick={() => handleStatusChange(user.id, 'banned')} className="text-xs bg-red-500 text-white py-1 px-2 rounded disabled:bg-red-200" disabled={user.status === 'banned'}>Bannir</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div>
            <PageTitle title="Panneau d'Administration" />

            <div className="mb-6 animate-fade-in-up">
                <StatCard icon={<UsersIcon className="h-6 w-6 text-sky-500"/>} label="Utilisateurs Approuvés" value={approvedUsersCount} delay={1} />
            </div>
            
            <div className="flex space-x-2 border-b-2 border-slate-200 dark:border-slate-700 mb-6 animate-fade-in-up">
                <button onClick={() => setView('users')} className={`py-2 px-4 font-semibold transition-colors ${view === 'users' ? 'border-b-2 border-sky-500 text-sky-500' : 'text-slate-500'}`}>Gérer les Utilisateurs</button>
                <button onClick={() => setView('events')} className={`py-2 px-4 font-semibold transition-colors ${view === 'events' ? 'border-b-2 border-sky-500 text-sky-500' : 'text-slate-500'}`}>Gérer les Événements</button>
            </div>

            {error && <MessageBox message={error} type="error" />}

            {loading ? <LoadingSpinner /> : (
                <>
                    {view === 'users' && (
                        // --- NOUVELLE STRUCTURE D'AFFICHAGE ---
                        <div className="space-y-8 animate-fade-in">
                            <div>
                                <h3 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-200">Demandes d'inscription en attente ({pendingUsers.length})</h3>
                                {pendingUsers.length > 0 ? (
                                    <UsersTable userList={pendingUsers} />
                                ) : (
                                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center text-slate-500">
                                        Aucune nouvelle demande d'inscription.
                                    </div>
                                )}
                            </div>
                            
                            <div>
                                <h3 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-200">Liste des utilisateurs ({managedUsers.length})</h3>
                                <UsersTable userList={managedUsers} />
                            </div>
                        </div>
                    )}

                    {view === 'events' && (
                       // ... (La partie événement reste inchangée)
                       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
                           <div>
                               <h3 className="text-xl font-bold mb-4">Ajouter un événement</h3>
                               <form onSubmit={handleEventSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg space-y-4">
                                   <input type="text" placeholder="Titre" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg" required />
                                   <textarea placeholder="Contenu de l'événement" value={newEvent.content} onChange={e => setNewEvent({...newEvent, content: e.target.value})} className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg" rows="4" required />
                                   <button type="submit" className="w-full bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600">Publier</button>
                               </form>
                           </div>
                           <div>
                               <h3 className="text-xl font-bold mb-4">Événements existants</h3>
                               <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                                   {events.length > 0 ? events.map(event => (
                                       <div key={event.id} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg flex justify-between items-start">
                                           <div>
                                               <h4 className="font-bold">{event.title}</h4>
                                               <p className="text-sm text-slate-500">{event.content}</p>
                                           </div>
                                           <button onClick={() => handleEventDelete(event.id)} className="p-2 text-red-500 hover:bg-red-100 rounded-full flex-shrink-0"><TrashIcon className="w-4 h-4" /></button>
                                       </div>
                                   )) : <p className="text-slate-500">Aucun événement à gérer.</p>}
                               </div>
                           </div>
                       </div>
                    )}
                </>
            )}
        </div>
    );
};

// --- Main Application Component ---
export default function App() {
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState('home');
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [onlineCount, setOnlineCount] = useState(0);

    // --- État pour les notifications toasts ---
    const [toasts, setToasts] = useState([]);

    // --- Badges de compteur sur les onglets de nav ---
    const [badges, setBadges] = useState({ chat: 0, files: 0, home: 0 });

    // Référence à la page courante pour les listeners (évite les closures stales)
    const pageRef = useRef(page);
    useEffect(() => { pageRef.current = page; }, [page]);

    // Fonction pour ajouter une notification
    const addToast = useCallback((title, content, type, targetPage) => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, title, content, type, onClick: () => setPage(targetPage) }]);
        // Le toast se supprime seul via la barre de progression interne (5s)
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 5500);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    // --- Écouteur global pour les notifications en temps réel ---
    useEffect(() => {
        if (!session?.user) return;

        const channel = supabase.channel('global_notifications_v2')
            // 1. Nouveau FICHIER uploadé par quelqu'un d'autre
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'files' }, (payload) => {
                if (payload.new.uploader_id === session.user.id) return; // Ignorer si c'est moi
                addToast(
                    'Nouveau Fichier 📁',
                    `"${payload.new.name}" ajouté par ${payload.new.uploader_name || 'quelqu\'un'}`,
                    'file',
                    'files'
                );
                // Incrémenter le badge seulement si on n'est pas déjà sur la page Files
                if (pageRef.current !== 'files') {
                    setBadges(prev => ({ ...prev, files: prev.files + 1 }));
                }
            })
            // 2. Nouveau MESSAGE reçu
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
                if (payload.new.user_id === session.user.id) return; // Ignorer si c'est moi
                // Notification toast uniquement si on n'est pas sur la page Chat
                if (pageRef.current !== 'chat') {
                    addToast(
                        'Nouveau Message 💬',
                        `${payload.new.user_name || 'Quelqu\'un'} : ${payload.new.text?.substring(0, 60) || ''}`,
                        'message',
                        'chat'
                    );
                    setBadges(prev => ({ ...prev, chat: prev.chat + 1 }));
                }
            })
            // 3. Nouvel ÉVÉNEMENT publié par un admin
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'events' }, (payload) => {
                addToast(
                    '📅 Nouvel Événement',
                    payload.new.title || 'Un nouvel événement a été publié',
                    'event',
                    'home'
                );
                // Incrémenter le badge Accueil seulement si on n'y est pas
                if (pageRef.current !== 'home') {
                    setBadges(prev => ({ ...prev, home: prev.home + 1 }));
                }
            })
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, [session, addToast]);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        const getSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setSession(session);
            setLoading(false);
        };
        getSession();

        const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => authListener.subscription.unsubscribe();
    }, []);

    const fetchProfile = useCallback(async () => {
        if (session?.user) {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', session.user.id)
                .single();
            
            if (error) console.error('Erreur de récupération du profil:', error);
            
            if (data && data.status !== 'approved') {
                alert('Votre compte est en attente d\'approbation ou a été banni.');
                await supabase.auth.signOut();
                setProfile(null);
            } else {
                setProfile(data);
            }
        } else {
            setProfile(null);
        }
    }, [session]);
    
    useEffect(() => {
        if (session) {
            fetchProfile();

            const room = supabase.channel(`user-${session.user.id}`);
            room.on('presence', { event: 'sync' }, () => {
                const userCount = Object.keys(room.presenceState()).length;
                setOnlineCount(userCount);
            }).subscribe(async (status) => {
                if (status === 'SUBSCRIBED') {
                    await room.track({ online_at: new Date().toISOString() });
                }
            });

            return () => {
                supabase.removeChannel(room);
            }
        } else {
            setLoading(false);
            setProfile(null);
        }
    }, [session, fetchProfile]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setPage('home');
    };
    
    const handleSetPage = (newPage) => {
        setPage(newPage);
        setSidebarOpen(false);
        // Effacer le badge de la page qu'on vient de visiter
        setBadges(prev => ({ ...prev, [newPage]: 0 }));
    };

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    }

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900"><LoadingSpinner /></div>
    }

    if (!profile) {
        return (
            <>
                <AnimationStyles />
                <AuthPage />
            </>
        );
    }

    const renderPage = () => {
        switch (page) {
            case 'home': return <HomePage key="home" currentUser={profile} onlineCount={onlineCount} />;
            case 'files': return <FilesPage key="files" currentUser={profile} />;
            case 'chat': return <ChatPage key="chat" currentUser={profile} />;
            case 'profile': return <ProfilePage key="profile" currentUser={profile} fetchProfile={fetchProfile} />;
            case 'admin': return <AdminPage key="admin" />;
            default: return <HomePage key="home" currentUser={profile} onlineCount={onlineCount} />;
        }
    };
    
    const NavLink = ({ pageName, icon: Icon, children }) => (
        <button onClick={() => handleSetPage(pageName)} className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 transform hover:translate-x-1 ${page === pageName ? 'bg-sky-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}>
            <div className="relative">
                <Icon className="h-6 w-6" />
                {badges[pageName] > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 animate-pulse">
                        {badges[pageName] > 9 ? '9+' : badges[pageName]}
                    </span>
                )}
            </div>
            <span className="flex-1">{children}</span>
            {badges[pageName] > 0 && (
                <span className="ml-auto bg-red-500 text-white text-[10px] font-bold min-w-[20px] h-5 rounded-full flex items-center justify-center px-1">
                    {badges[pageName] > 9 ? '9+' : badges[pageName]}
                </span>
            )}
        </button>
    );

    const sidebarContent = (
        <div className="bg-slate-800 text-white flex flex-col h-full">
            <div className="h-20 flex items-center gap-3 justify-center text-2xl font-bold border-b border-slate-700">
                <AppLogo />
                <span>Study Hub</span>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-2 font-semibold">
                <NavLink pageName="home" icon={HomeIcon}>Accueil</NavLink>
                <NavLink pageName="files" icon={FileIcon}>Fichiers</NavLink>
                <NavLink pageName="chat" icon={ChatIcon}>Chat</NavLink>
                <NavLink pageName="profile" icon={UserIcon}>Profil</NavLink>
                {profile.role === 'admin' && (
                    <NavLink pageName="admin" icon={AdminIcon}>Admin</NavLink>
                )}
            </nav>
            <div className="px-4 py-4 border-t border-slate-700 space-y-2">
                <button onClick={toggleTheme} className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-colors duration-200 text-slate-400 hover:bg-slate-700 hover:text-white font-semibold">
                    {theme === 'light' ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
                    <span>{theme === 'light' ? 'Thème Sombre' : 'Thème Clair'}</span>
                </button>
                <button onClick={handleLogout} className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-colors duration-200 text-slate-400 hover:bg-slate-700 hover:text-white font-semibold"><LogoutIcon /><span>Déconnexion</span></button>
            </div>
        </div>
    );

    return (
        <>
        <AnimationStyles />
        
        {/* --- NOUVEAU : On affiche les notifications ici --- */}
        <ToastContainer toasts={toasts} removeToast={removeToast} />
        
        <div className={`flex h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors`}>
            <aside className="hidden md:block md:w-64 flex-shrink-0 bg-slate-800">{sidebarContent}</aside>
            <div className={`fixed inset-0 z-30 transition-opacity duration-300 md:hidden ${isSidebarOpen ? 'bg-black bg-opacity-50' : 'bg-opacity-0 pointer-events-none'}`} onClick={() => setSidebarOpen(false)}></div>
            <aside className={`fixed top-0 left-0 h-full w-64 bg-slate-800 z-40 transform transition-transform duration-300 md:hidden ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>{sidebarContent}</aside>

            <div className="flex-1 flex flex-col min-h-0">
                <header className="md:hidden h-16 bg-white dark:bg-slate-800 shadow-sm flex items-center justify-between px-4 flex-shrink-0 border-b border-slate-200 dark:border-slate-700 transition-colors">
                       <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                           <MenuIcon className="h-6 w-6 text-slate-700 dark:text-slate-300" />
                       </button>
                       <div className="text-xl font-bold text-sky-600 dark:text-sky-400">{page.charAt(0).toUpperCase() + page.slice(1)}</div>
                       <div className="w-8"></div>
                </header>
                
                <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                    <div className="animate-fade-in">
                        {renderPage()}
                    </div>
                </main>
            </div>
        </div>
        </>
    );
}