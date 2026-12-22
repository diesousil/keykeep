import User from './user';

export default class SignInResponse {

    user: User;
    message: string;

    constructor() {
        this.user = new User();
        this.message = '';
    }
}