import {useState} from "react";
import {createToken, getErrorMessage} from "../../utils/constats.ts";
import {useLoginUserMutation} from "../../features/api/autorisationApi.ts";



const SignIn = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const [loginUser] = useLoginUserMutation();


    const handleClickSignIn = async () => {
        const token = createToken(login, password);
        try {
            const userData = await loginUser(token).unwrap();
            setMessage(`Welcome back, ${userData.firstName}!`);
            setLogin('');
            setPassword('');
        } catch (error: unknown) {
            setMessage(`Login failed: ${getErrorMessage(error)}`);
        }

    };
    const handleClickClear = () => {
        setPassword("");
        setLogin("");
    };
    return (
        <div>
            <label>Login:
                <input
                    type={'text'}
                    onChange={e => setLogin(e.target.value)}
                    value={login}
                />
            </label>
            <label>Password:
                <input
                    type={'password'}
                    onChange={e => setPassword(e.target.value)}
                    value={password}
                />
            </label>

            <button onClick={handleClickSignIn}>Sign In</button>
            <button onClick={handleClickClear}>Clear</button>


            {message && <p>{message}</p>}
        </div>
    );
};


export default SignIn;