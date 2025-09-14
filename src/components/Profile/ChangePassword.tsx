import {useState} from "react";
import {useChangePasswordMutation} from "../../features/api/autorisationApi.ts";
import {useAppSelector} from "../../app/hooks.ts";
import {createToken} from "../../utils/constats.ts";


interface ChangePasswordProps {
    close: () => void
}

const ChangePassword = ({close}: ChangePasswordProps) => {
    const user = useAppSelector(state => state.user);
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [changePassword] = useChangePasswordMutation();

    const handleSaveAndClose = async () => {
        if (newPassword !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        const token = createToken(user.login, oldPassword);

        try {
            await changePassword({ oldPassword, newPassword, token }).unwrap();
            close();
        } catch (error) {
            alert((error as Error).message);
        }
    };
    const handleClickClear = () => {
        setNewPassword("");
        setOldPassword("");
        setConfirmPassword("");
    }


    return (
        <div>

            <label> Old Password:
                <input
                    type={'password'}
                    onChange={(e) => setOldPassword(e.target.value)}
                    value={oldPassword}
                />
            </label>

            <label> New password:
                <input
                    type={'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />
            </label>

            <label> New password:
                <input
                    type={'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
            </label>

            <button onClick={handleSaveAndClose}> Save and Close</button>
            <button onClick={close}>Close without Save</button>
            <button onClick={handleClickClear}> Clear</button>


        </div>
    );
};
export default ChangePassword;