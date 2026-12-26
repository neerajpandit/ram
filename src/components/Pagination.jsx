import React from 'react';
import { useTranslation } from '../i18n/useTranslation';

const Pagination = ({ pagination, onPageChange }) => {
  const { t } = useTranslation();
  const { currentPage, totalPages, limit, totalCount } = pagination;
  const from = totalCount === 0 ? 0 : (currentPage - 1) * limit + 1;
  const to = Math.min(currentPage * limit, totalCount);

  return (
    <div className="flex items-center justify-between mt-4">
      <div className="text-sm text-gray-600">
        {t('pagination.showing', { from, to, total: totalCount })}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`px-3 py-1 rounded-md ${
            currentPage === 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
          }`}
        >
          {t('pagination.prev')}
        </button>

        <button className="px-3 py-1 rounded-md bg-blue-500 text-white cursor-default">
          {currentPage}
        </button>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className={`px-3 py-1 rounded-md ${
            currentPage === totalPages || totalPages === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
          }`}
        >
          {t('pagination.next')}
        </button>
      </div>
    </div>
  );
};

export default Pagination;
