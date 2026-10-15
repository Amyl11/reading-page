import { useEffect, useMemo, useRef, useState } from "react";
import StoryCard from "./StoryCard";
import "./List.css";

const ROWS_PER_PAGE = 8;

const stories_placeholder = [
    {
        id: 1,
        title: "Những trang sách mùa hạ",
        chapter: "Chương 12",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 2,
        title: "Thành phố sau màn mưa",
        chapter: "Chương 08",
        author: "Drama",
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 3,
        title: "Khu vườn của những vì sao",
        chapter: "Chương 21",
        author: "Fantasy",
        cover: "https://images.unsplash.com/photo-1518373714866-3f1478910cc0?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 4,
        title: "Nhật ký người du hành",
        chapter: "Chương 05",
        author: "Adventure",
        cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 5,
        title: "Lời hứa dưới ánh trăng",
        chapter: "Chương 17",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 6,
        title: "Bản đồ của ký ức",
        chapter: "Chương 03",
        author: "Mystery",
        cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 7,
        title: "Mật mã trong thư viện",
        chapter: "Chương 14",
        author: "Mystery",
        cover: "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 8,
        title: "Căn nhà bên bờ biển",
        chapter: "Chương 09",
        author: "Drama",
        cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 9,
        title: "Ngày mai sẽ có nắng",
        chapter: "Chương 18",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 10,
        title: "Qua miền ký ức",
        chapter: "Chương 06",
        author: "Adventure",
        cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 11,
        title: "Những trang sách mùa hạ",
        chapter: "Chương 13",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 12,
        title: "Thành phố sau màn mưa",
        chapter: "Chương 09",
        author: "Drama",
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 13,
        title: "Khu vườn của những vì sao",
        chapter: "Chương 22",
        author: "Fantasy",
        cover: "https://images.unsplash.com/photo-1518373714866-3f1478910cc0?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 14,
        title: "Nhật ký người du hành",
        chapter: "Chương 06",
        author: "Adventure",
        cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 15,
        title: "Lời hứa dưới ánh trăng",
        chapter: "Chương 18",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 16,
        title: "Bản đồ của ký ức",
        chapter: "Chương 04",
        author: "Mystery",
        cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 17,
        title: "Mật mã trong thư viện",
        chapter: "Chương 15",
        author: "Mystery",
        cover: "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 18,
        title: "Căn nhà bên bờ biển",
        chapter: "Chương 10",
        author: "Drama",
        cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 19,
        title: "Ngày mai sẽ có nắng",
        chapter: "Chương 19",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 20,
        title: "Qua miền ký ức",
        chapter: "Chương 07",
        author: "Adventure",
        cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 21,
        title: "Những trang sách mùa hạ",
        chapter: "Chương 14",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 22,
        title: "Thành phố sau màn mưa",
        chapter: "Chương 10",
        author: "Drama",
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 23,
        title: "Khu vườn của những vì sao",
        chapter: "Chương 23",
        author: "Fantasy",
        cover: "https://images.unsplash.com/photo-1518373714866-3f1478910cc0?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 24,
        title: "Nhật ký người du hành",
        chapter: "Chương 07",
        author: "Adventure",
        cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 25,
        title: "Lời hứa dưới ánh trăng",
        chapter: "Chương 19",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 26,
        title: "Bản đồ của ký ức",
        chapter: "Chương 09",
        author: "Mystery",
        cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 27,
        title: "Mật mã trong thư viện",
        chapter: "Chương 19",
        author: "Mystery",
        cover: "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 28,
        title: "Căn nhà bên bờ biển",
        chapter: "Chương 19",
        author: "Drama",
        cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 29,
        title: "Ngày mai sẽ có nắng",
        chapter: "Chương 20",
        author: "Romance",
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    },
    {
        id: 30,
        title: "Qua miền ký ức",
        chapter: "Chương 106",
        author: "Adventure",
        cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85",
    },
];

function List({ title, stories = stories_placeholder, showPagination = true, rowsPerPage = ROWS_PER_PAGE }) {
    const sectionRef = useRef(null);
    const listRef = useRef(null);
    const firstRenderRef = useRef(true);
    const [columns, setColumns] = useState(5);
    const [page, setPage] = useState(1);

    useEffect(() => {
        const list = listRef.current;

        if (!list) {
            return undefined;
        }

        function updateColumns() {
            const configuredColumns = Number.parseInt(
                window.getComputedStyle(list).getPropertyValue("--list-columns"),
                10,
            );
            const nextColumns = configuredColumns || 5;
            const pageCount = Math.max(
                1,
                Math.ceil(stories.length / (nextColumns * rowsPerPage)),
            );

            setColumns(nextColumns);
            setPage((currentPage) => Math.min(currentPage, pageCount));
        }

        updateColumns();
        const resizeObserver = new ResizeObserver(updateColumns);
        resizeObserver.observe(list);

        return () => resizeObserver.disconnect();
    }, [rowsPerPage, stories.length]);

    const pageSize = columns * rowsPerPage;
    const pageCount = Math.max(1, Math.ceil(stories.length / pageSize));
    const currentPage = showPagination ? Math.min(page, pageCount) : 1;

    useEffect(() => {
        if (firstRenderRef.current) {
            firstRenderRef.current = false;
            return;
        }

        sectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }, [currentPage]);

    const visibleStories = useMemo(() => {
        if (!showPagination) {
            return stories.slice(0, pageSize);
        }

        const startIndex = (currentPage - 1) * pageSize;
        return stories.slice(startIndex, startIndex + pageSize);
    }, [currentPage, pageSize, showPagination, stories]);

    function movePage(nextPage) {
        setPage(Math.min(Math.max(nextPage, 1), pageCount));
    }

    return (
        <section className="list-section" ref={sectionRef}>
            <div className="list-heading">
                <h2>{title}</h2>
                {showPagination && (
                    <div className="list-pagination" aria-label={`Phân trang ${title}`}>
                        <button
                            type="button"
                            aria-label="Về trang đầu"
                            disabled={currentPage === 1}
                            onClick={() => movePage(1)}
                        >
                            ‹‹
                        </button>
                        <button
                            type="button"
                            aria-label="Trang trước"
                            disabled={currentPage === 1}
                            onClick={() => movePage(currentPage - 1)}
                        >
                            ‹
                        </button>
                        <span>Trang {currentPage} / {pageCount}</span>
                        <button
                            type="button"
                            aria-label="Trang sau"
                            disabled={currentPage === pageCount}
                            onClick={() => movePage(currentPage + 1)}
                        >
                            ›
                        </button>
                        <button
                            type="button"
                            aria-label="Đến trang cuối"
                            disabled={currentPage === pageCount}
                            onClick={() => movePage(pageCount)}
                        >
                            ››
                        </button>
                    </div>
                )}
            </div>

            <div className="list-grid" ref={listRef}>
                {visibleStories.length > 0 ? (
                    visibleStories.map((story) => (
                        <StoryCard key={story.id} {...story} />
                    ))
                ) : (
                    <p className="list-empty">NO DATABASE CONNECTION.</p>
                )}
            </div>

            <div className="list-bottom">
                {showPagination && (
                    <div className="list-pagination" aria-label={`Phân trang ${title}`}>
                        <button
                            type="button"
                            aria-label="Về trang đầu"
                            disabled={currentPage === 1}
                            onClick={() => movePage(1)}
                        >
                            &lt;&lt;
                        </button>
                        <button
                            type="button"
                            aria-label="Trang trước"
                            disabled={currentPage === 1}
                            onClick={() => movePage(currentPage - 1)}
                        >
                            ‹
                        </button>
                        <span>Trang {currentPage} / {pageCount}</span>
                        <button
                            type="button"
                            aria-label="Trang sau"
                            disabled={currentPage === pageCount}
                            onClick={() => movePage(currentPage + 1)}
                        >
                            ›
                        </button>
                        <button
                            type="button"
                            aria-label="Đến trang cuối"
                            disabled={currentPage === pageCount}
                            onClick={() => movePage(pageCount)}
                        >
                            &gt;&gt;
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}

export default List;
