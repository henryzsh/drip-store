import InfoPage from "@/pages/common/InfoPage";
import { pagesData } from "@/data/pagesData";

const infoRoutes = Object.keys(pagesData).map((page) => ({
    path: `/${page}`,
    element: <InfoPage page={page} />,
}));

export default infoRoutes;
