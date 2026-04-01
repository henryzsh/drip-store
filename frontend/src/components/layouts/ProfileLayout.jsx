import { Outlet } from "react-router-dom";
import Submenu from "@/components/ui/ProfileSubMenu";
import Layout from "@/components/layouts/Layout";

function ProfileLayout() {
    return (
        <Layout>
            <div className="flex min-h-screen  justify-center  pt-16 bg-light-gray-3">
                <div className="hidden lg:block">
                    <Submenu />
                </div>
                <Outlet />
            </div>
        </Layout>
    );
}
 
export default ProfileLayout;