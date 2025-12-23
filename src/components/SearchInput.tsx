import { InputAdornment, TextField } from '@mui/material';
import { SearchIcon } from 'lucide-react';
import * as React from 'react';

export interface SearchInputProps {
  // Define any props you want to pass to the component
  placeholder?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  id: string;
  label?: string;
  disabled?: boolean;
}

const SearchInput: React.FunctionComponent<SearchInputProps> = ({
  placeholder = 'Search...',
  onChange,
  id = 'search-input',
  label = '',
  disabled = false,
}) => {
  return (
    <TextField
      id={id}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end" sx={{ color: 'greyscale.400' }}>
              <SearchIcon width={20} height={20} />
            </InputAdornment>
          ),
        },
      }}
      placeholder={placeholder}
      disabled={disabled}
      onChange={onChange}
      label={label}
      size="small"
      sx={(theme) => ({
        '& .MuiInputBase-root': {
          height: 32,
          borderRadius: 2,
          backgroundColor: theme.palette.grey['50'],
          '& fieldset': {
            borderColor: 'greyscale.100',
          },
          '& .MuiInputBase-input': {
            padding: theme.spacing(0.75, 2, 0.75, 2),
            fontSize: 12,
            fontFamily: 'Inter, sans-serif',
          },
        },
      })}
    />
  );
};

export default SearchInput;
