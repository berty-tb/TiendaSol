import {IconButton} from '@mui/material';
import {
    ChevronLeft,
    ChevronRight,
    FirstPage,
    LastPage
} from '@mui/icons-material';
import styles from './Pagination.module.css';

const Pagination = ({currentPage, totalPages, onPageChange}) => {
    const getPageNumbers = () => {
        const pages = [];
        const showPages = 7; // Mostrar hasta 7 páginas

        if (totalPages <= showPages) {
            // Mostrar todas las páginas si son pocas
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {

            if (currentPage <= 4) {
                // Inicio: 1 2 3 4 5 ... 10
                for (let i = 1; i <= 5; i++) {
                    pages.push(i);
                }
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 3) {
                // Final: 1 ... 6 7 8 9 10
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 4; i <= totalPages; i++) {
                    pages.push(i);
                }
            } else {
                // Medio: 1 ... 4 5 6 ... 10
                pages.push(1);
                pages.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) {
                    pages.push(i);
                }
                pages.push('...');
                pages.push(totalPages);
            }
        }

        return pages;
    };

    const handlePageClick = (page) => {
        if (page !== '...' && page !== currentPage) {
            onPageChange(page);
        }
    };

    return (
        <div className={styles.paginationContainer}>
            <div className={styles.pagination}>
                {/* Botón Primera Página */}
                <IconButton
                    onClick={() => handlePageClick(1)}
                    disabled={currentPage === 1}
                    className={styles.navButton}
                    size="small"
                >
                    <FirstPage />
                </IconButton>

                {/* Botón Anterior */}
                <IconButton
                    onClick={() => handlePageClick(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={styles.navButton}
                    size="small"
                >
                    <ChevronLeft />
                </IconButton>

                {/* Números de página */}
                {getPageNumbers().map((page, index) => (
                    <button
                        key={index}
                        onClick={() => handlePageClick(page)}
                        className={`${styles.pageButton} ${
                            page === currentPage ? styles.active : ''
                        } ${page === '...' ? styles.dots : ''}`}
                        disabled={page === '...'}
                    >
                        {page}
                    </button>
                ))}

                {/* Botón Siguiente */}
                <IconButton
                    onClick={() => handlePageClick(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={styles.navButton}
                    size="small"
                >
                    <ChevronRight />
                </IconButton>

                {/* Botón Última Página */}
                <IconButton
                    onClick={() => handlePageClick(totalPages)}
                    disabled={currentPage === totalPages}
                    className={styles.navButton}
                    size="small"
                >
                    <LastPage />
                </IconButton>
            </div>

            {/* Info de página */}
            <div className={styles.pageInfo}>
                Página {currentPage} de {totalPages}
            </div>
        </div>
    );
};

export default Pagination;

