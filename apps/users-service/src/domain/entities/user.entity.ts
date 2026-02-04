export class User {
    constructor (
        public readonly id: string,
        public name: string,
        public email: string,
        public readonly createdAt: Date,
    ) {}

    static create(props: {name: string; email: string}) {
        return new User(
            crypto.randomUUID(),
            props.name,
            props.email,
            new Date(),
        );
    }
}