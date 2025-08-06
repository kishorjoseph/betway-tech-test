export interface FooterProps {
    active: string;
}
export interface FooterText {
    promoText: string;
    promoOffer: string;
    joinButtonText: string;
}

export interface HeaderProps {
    active: string;
    onChange: (tab: string) => void;
}

export interface LoginModalProps {
    onClose: () => void;
    onUpdateResult: React.Dispatch<React.SetStateAction<LoginResult | null>>;
}

export interface LoginResult {
    accountId: string;
    accountStatus: string;
    name: string;
    registeredCountry: string;
}

export interface LoginError {
    name?: string
    email?: string;
    password?: string;
    confirmPassword?: string
}

export interface NavBarProps {
    active: string;
    onChange: (tab: string) => void;
}

export interface LoginUIText {
    title: string;
    subtitle: string;
    registerLinkText: string;
    usernamePlaceholder: string;
    passwordPlaceholder: string;
    loginButtonText: string;
    forgotLinkText: string;
};