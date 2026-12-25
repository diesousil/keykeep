import CredentialTag from "./credentialTag";
export default interface Credential {
    id: string;
    title: string;
    description: string | null;
    url: string | null;
    username: string | null;
    observations: string | null;
    tags?: CredentialTag[];
    created_at?: string;
    updated_at?: string;
}