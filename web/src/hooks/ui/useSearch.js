import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { productFilters } from '@/data/productsData';
import { useProducts } from '@/hooks/shop/useProducts';
import { normalize } from '@/utils/text';

export function useSearch() {
    const [query, setQuery] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const { products } = useProducts();
    const navigate = useNavigate();

    const filterOptions = useMemo(() => [
        ...products.map((p) => p.name),
        ...productFilters.brand.map((b) => b.text),
        ...productFilters.category.map((c) => c.text),
    ], [products])

    const filteredSuggestions = useMemo(() =>
        Array.from(new Set(filterOptions)).filter((value) =>
            query && normalize(value).includes(normalize(query))
        ),
        [filterOptions, query]
    )

    const handleSearch = () => {
        const trimmed = query.trim();
        navigate(trimmed ? `/produtos?filter=${encodeURIComponent(trimmed)}` : '/produtos');
        setIsDropdownOpen(false);
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSearch();
    }

    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value);
        setIsDropdownOpen(!!value);
        if (!value) navigate('/produtos');
    }

    const handleSelectSuggestion = (value) => {
        setQuery(value);
        navigate(`/produtos?filter=${encodeURIComponent(value)}`);
        setIsDropdownOpen(false);
    }

    const close = () => {
        setIsDropdownOpen(false);
    }

    return {
        query,
        isDropdownOpen,
        filteredSuggestions,
        handleSearch,
        handleKeyDown,
        handleChange,
        handleSelectSuggestion,
        close,
    }
}

