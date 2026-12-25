import User from "../dto/user";

export default class signUpResponse {
	user: User;
	message: string;

	constructor() {
		this.user = new User();
		this.message = "";
	}
}
