import ToggleMode from "@/components/shared/buttons/ToggleMode";
import NavarDesktop from "@/components/feed/NavarDesktop";
import MobileHeader from "@/components/feed/MobileHeader";
import MobileBottomNav from "@/components/feed/MobileBottomNav";
import LeftSidebar from "@/components/feed/LeftSidebar";
import RightSidebar from "@/components/feed/RightSidebar";

export default function AppLayout({children,}: {children: React.ReactNode;}) {
    return (
        <div className="_layout _layout_main_wrapper">
            {/* <!--Switching Btn Start--> */}
            <ToggleMode />
            
            <div className="_main_layout">
                <NavarDesktop />
                <MobileHeader />
                <MobileBottomNav />

                <div className="container _custom_container">
				    <div className="_layout_inner_wrap">
					    <div className="row">
                            <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                                <LeftSidebar />
                            </div>
                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                <>{children}</>
                            </div>
                            <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                                <RightSidebar />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}