import {useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {useUpdateProfileMutation} from "../../features/api/autorisationApi.ts";
import {setUser} from "../../features/user/userSlice.ts";


interface EditProfileProps {
    close: () => void
}

const EditProfile = ({close}: EditProfileProps) => {
    const user = useAppSelector(state => state.user);
    const token = useAppSelector(state => state.token);
    const dispatch = useAppDispatch();

    const [firstName, setFirstName] = useState(user.firstName);
    const [lastName, setLastName] = useState(user.lastName);
    const [updateProfile] = useUpdateProfileMutation();

    const handleSaveAndClose = async () => {
        const updatedUser = await updateProfile({ user: { ...user, firstName, lastName }, token }).unwrap();
        dispatch(setUser(updatedUser));
        close();
    };


    const handleClickClear = () => {
        setFirstName("");
        setLastName("");
    };


        return (
            <div>

                <label> FirstName:
                    <input
                        type={'text'}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </label>

                <label> LastName:
                    <input
                        type={'text'}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </label>

                <button onClick={handleSaveAndClose}> Save and Close</button>
                <button onClick={close}>Close without Save</button>
                <button onClick={handleClickClear}> Clear</button>

            </div>
        );
    };

    export default EditProfile;