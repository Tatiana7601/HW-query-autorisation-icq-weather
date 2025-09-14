import { useAppSelector } from "../../app/hooks.ts";

const ProfileData = () => {
    const user = useAppSelector(state => state.user);

    if (!user) return null;

    const { firstName, lastName, login, roles } = user;

    return (
        <div>
            <p>FirstName: {firstName}</p>
            <p>LastName: {lastName}</p>
            <p>Login: {login}</p>
            <ul>
                {roles.map(role => <li key={role}>{role}</li>)}
            </ul>
        </div>
    );
};

export default ProfileData;