import ProfileData from "./ProfileData.tsx";
import {useAppDispatch} from "../../app/hooks.ts";
import {clearUser} from "../../features/user/userSlice.ts";
import {clearToken} from "../../features/token/tokenSlice.ts";


function UpdateData() {
    return null;
}

const Profile = () => {
    const dispatch = useAppDispatch();


    const handleClickLogOut = () => {
        dispatch (clearUser());
        dispatch (clearToken());
    }

    return (
        <div>
            <ProfileData/>
            <button onClick={handleClickLogOut}> LogOut</button>
            <UpdateData/>
        </div>
    );
};

export default Profile;