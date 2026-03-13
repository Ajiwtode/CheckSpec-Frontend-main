import React from 'react'
import type { SelectChangeEvent } from '@mui/material'
import { Box, Typography, Select, MenuItem, IconButton } from '@mui/material'
import {
  FirstPage,
  LastPage,
  ChevronLeft,
  ChevronRight
} from '@mui/icons-material'
import './pagination.scss'

interface PaginationProps {
  count: number
  rowsPerPage: number
  page: number
  onChangePage: (newPage: number) => void
  onRowsPerPageChange: (event: SelectChangeEvent<number>) => void
}

const Pagination: React.FC<PaginationProps> = ({
  count,
  rowsPerPage,
  page,
  onChangePage,
  onRowsPerPageChange
}) => {
  const totalPages = Math.ceil(count / rowsPerPage)

  const handlePageChange = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) {
      onChangePage(newPage)
    }
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px',
        gap: 1
      }}
    >
      <div className="d-flex align-items-center">
        <Typography variant='body2'>Items per page:</Typography>

        <Select<number>
          value={rowsPerPage}
          className='page-num'
          onChange={onRowsPerPageChange}
          size='small'
          sx={{ 
            width: '70px',
            '& .MuiOutlinedInput-notchedOutline': {
              border: 'none'
            },
            '& .MuiOutlinedInput-root': {
              '&:hover fieldset': {
                border: 'none'
              },
              '&.Mui-focused fieldset': {
                border: 'none'
              }
            }
          }}
        >
          {[5, 10, 15, 20].map(rows => (
            <MenuItem key={rows} value={rows}>
              {rows}
            </MenuItem>
          ))}
        </Select>
      </div>

      <div className="d-flex align-items-center">
        <Typography variant='body2'>
          {page * rowsPerPage + 1}-{Math.min(count, (page + 1) * rowsPerPage)} of{' '}
          {count}
        </Typography>

        <IconButton onClick={() => handlePageChange(0)} disabled={page === 0}>
          <FirstPage />
        </IconButton>
        <IconButton
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 0}
        >
          <ChevronLeft />
        </IconButton>
        <IconButton
          onClick={() => handlePageChange(page + 1)}
          disabled={page >= totalPages - 1}
        >
          <ChevronRight />
        </IconButton>
        <IconButton
          onClick={() => handlePageChange(totalPages - 1)}
          disabled={page >= totalPages - 1}
        >
          <LastPage />
        </IconButton>
      </div>
    </Box>
  )
}

export default Pagination
