
import Credential from "../dto/credential";
export default interface CredentialsResponse {
    success: boolean;
    data: Credential[];
    meta?: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}