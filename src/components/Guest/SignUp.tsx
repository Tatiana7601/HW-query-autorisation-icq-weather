import {useState} from "react";
import type {UserRegister} from "../../utils/types";
import {useRegisterUserMutation} from "../../features/api/autorisationApi.ts";
import {getErrorMessage} from "../../utils/constats.ts";


const SignUp = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [message, setMessage] = useState('');

    const[registerUser] = useRegisterUserMutation();


    const handleClickSignUp = async () => {
        const newUser: UserRegister = {
            login,
            password,
            firstName,
            lastName
        };
        try {
            await registerUser(newUser).unwrap();
            setMessage('Registration successful!');
            handleClickClear();
        } catch (error: unknown) {
            setMessage(`Registration failed: ${getErrorMessage(error)}`);
        }
    };

    const handleClickClear = () => {
        setPassword("");
        setLogin("");
        setFirstName('');
        setLastName('');
    }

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
            <label>FirstName:
                <input
                    type={'text'}
                    onChange={e => setFirstName(e.target.value)}
                    value={firstName}
                />
            </label>
            <label>LastName:
                <input
                    type={'text'}
                    onChange={e => setLastName(e.target.value)}
                    value={lastName}
                />
            </label>

            <button onClick={handleClickSignUp}>Sign Up</button>
            <button onClick={handleClickClear}>Clear</button>

            {message && <div style={{ marginTop: '10px' }}>{message}</div>}
        </div>
    );
};

export default SignUp;