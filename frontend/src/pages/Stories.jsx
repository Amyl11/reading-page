import Header from "../components/Header";
import List from "../components/List";


function Stories() {
    return (
        <div className="site-shell">
            <Header />
            <main className="content">
                <List
                    title="Danh sách truyện"
                    
                />
            </main>
        </div>

    )
}

export default Stories;