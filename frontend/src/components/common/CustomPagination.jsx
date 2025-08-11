// CustomPagination.js
import React from "react";
import { Pagination, Stack } from "@mui/material";
import { useGridApiContext, useGridSelector, gridPageSelector, gridPageCountSelector } from "@mui/x-data-grid";

const CustomPagination = () => {
  const apiRef = useGridApiContext();
  const page = useGridSelector(apiRef, gridPageSelector);
  const pageCount = useGridSelector(apiRef, gridPageCountSelector);

  const handleChange = (event, value) => {
    apiRef.current.setPage(value - 1);
  };

  return (
   <Stack spacing={2} justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
      <Pagination
        count={pageCount}
        page={page + 1}
        onChange={handleChange}
        variant="outlined"
        shape="rounded"
        color="primary"
        showFirstButton
        showLastButton
      />
    </Stack>
  );
};

export default CustomPagination;
