import { Outlet } from "react-router-dom";
import Submenu from "@/components/ui/ProfileSubMenu";
import Layout from "@/components/layouts/Layout";

function ProfileLayout() {
    return (
        <Layout>
            <div className="flex min-h-screen flex-col gap-5 pt-16 bg-light-gray-3 lg:flex-row lg:justify-center lg:gap-0">
                <div className="mx-5 hidden md:block lg:mx-0">
                    <Submenu />
                </div>
                <Outlet />
            </div>
        </Layout>
    );
}
 
export default ProfileLayout;
