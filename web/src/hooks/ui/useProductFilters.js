import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { findOption, productFilters } from '@/data/productsData';
import { useProducts } from '@/hooks/shop/useProducts';
import { normalize } from '@/utils/text';
import { getActivePrice } from '@/utils/money';

export function useProductFilters() {
    const { products, isPending, isError } = useProducts();
    const navigate = useNavigate();
    const location = useLocation();
    const { category = '' } = useParams();

    const [sortOption, setSortOption] = useState('relevantes');
    const [filters, setFilters] = useState({
        categorys: [],
        brand: [],
        condition: '',
        gender: [],
    })
    const [searchText, setSearchText] = useState('');

    const queryParams = useMemo(() => {
        const searchParams = new URLSearchParams(location.search);
        const filter = searchParams.get('filter') || '';
        const extraCat = searchParams.getAll('cat');

        const knownFilters = [
            ...productFilters.brand.map((item) => item.value),
            ...productFilters.gender.map((item) => item.value),
            ...productFilters.condition.map((item) => item.value),
        ]

        let gender = [], brand = [], condition = '';

        if (knownFilters.includes(filter.toLowerCase())) {
            if (['masculino', 'feminino', 'unissex'].includes(filter.toLowerCase())) {
                gender = [filter.toLowerCase()];
            } else if (['novo', 'usado'].includes(filter.toLowerCase())) {
                condition = filter.toLowerCase();
            } else {
                brand = [filter.toLowerCase()];
            }
        }

        const querybrand = searchParams.getAll('brand');
        const querygender = searchParams.getAll('gender');

        return {
            brand: querybrand.length ? querybrand : brand,
            condition: searchParams.get('condition') || condition,
            gender: querygender.length ? querygender : gender,
            categorys: [category, ...extraCat].filter(Boolean),
            filterText: filter,
        }
    }, [category, location.search])

    useEffect(() => {
        setFilters({
            categorys: queryParams.categorys,
            brand: queryParams.brand,
            condition: queryParams.condition,
            gender: queryParams.gender,
        })
        setSearchText(queryParams.filterText)
    }, [queryParams])

    const filteredProducts = useMemo(() => {
        let filtered = [...products];

        if (filters.categorys.length)
            filtered = filtered.filter((p) => p.categories.some(({ value }) => filters.categorys.includes(value)));

        if (filters.brand.length)
            filtered = filtered.filter((p) => filters.brand.includes(p.brand.value));

        if (filters.condition)
            filtered = filtered.filter((p) => normalize(p.condition.value) === normalize(filters.condition));

        if (filters.gender.length)
            filtered = filtered.filter((p) => filters.gender.includes(p.gender.value));

        if (searchText.trim()) {
            const textoNorm = normalize(searchText);
            filtered = filtered.filter((p) =>
                normalize(p.brand.value).includes(textoNorm) ||
                normalize(p.name).includes(textoNorm) ||
                p.categories.some(({ name }) => normalize(name).includes(textoNorm))
            )
        }

        if (sortOption === 'menor-preco') {
            filtered.sort((a, b) => getActivePrice(a.price, a.priceDiscount) - getActivePrice(b.price, b.priceDiscount));
        } else if (sortOption === 'maior-preco') {
            filtered.sort((a, b) => getActivePrice(b.price, b.priceDiscount) - getActivePrice(a.price, a.priceDiscount));
        } else {
            filtered.sort((a, b) => {
                const score = (p) => {
                    let s = 0;
                    if (filters.brand.includes(p.brand.value)) s += 3;
                    if (filters.gender.includes(p.gender.value)) s += 2;
                    if (normalize(filters.condition) === normalize(p.condition.value)) s += 1;
                    if (p.categories.some(({ value }) => filters.categorys.includes(value))) s += 2;
                    return s;
                }
                return score(b) - score(a);
            })
        }

        return filtered;
    }, [products, filters, sortOption, searchText])

    const updateFilter = (filterKey, value) => {
        const searchParams = new URLSearchParams(location.search);
        let categorys = [...(filters.categorys || [])];
        let brand = [...(filters.brand || [])];
        let gender = [...(filters.gender || [])];
        let condition = filters.condition;
        let filterTextLocal = searchText;

        if (filterKey === 'categorys') {
            categorys = categorys.includes(value)
                ? categorys.filter((c) => c !== value)
                : [...categorys, value]
            searchParams.delete('cat');
            categorys.slice(1).forEach((c) => searchParams.append('cat', c))
        } else if (filterKey === 'brand') {
            brand = brand.includes(value) ? brand.filter((m) => m !== value) : [...brand, value]
            searchParams.delete('brand');
            brand.forEach((m) => searchParams.append('brand', m))
        } else if (filterKey === 'gender') {
            gender = gender.includes(value) ? gender.filter((g) => g !== value) : [...gender, value]
            searchParams.delete('gender');
            gender.forEach((g) => searchParams.append('gender', g))
        } else if (filterKey === 'condition') {
            condition = condition === value ? '' : value;
            condition ? searchParams.set('condition', condition) : searchParams.delete('condition');
        } else if (filterKey === 'filter') {
            filterTextLocal = '';
            searchParams.delete('filter');
        }

        const primary = categorys[0] || '';
        const path = primary ? `/produtos/${primary}` : '/produtos';

        setFilters({ categorys, brand, gender, condition });
        setSearchText(filterTextLocal);
        navigate({ pathname: path, search: searchParams.toString() });
    }

    const buildFilterText = useMemo(() => {
        const parts = [];

        filters.categorys.forEach((cat) => {
            const obj = productFilters.category.find((c) => c.value === cat);
            parts.push(`Categoria: ${obj ? obj.text : cat}`);
        })
        filters.brand.forEach((b) => {
            const obj = productFilters.brand.find((m) => m.value === normalize(b));
            parts.push(`Marca: ${obj ? obj.text : b}`);
        })
        filters.gender.forEach((gen) => {
            const obj = productFilters.gender.find((g) => g.value === normalize(gen));
            parts.push(`Gênero: ${obj ? obj.text : gen}`);
        })
        if (filters.condition) {
            const obj = productFilters.condition.find((e) => e.value === normalize(filters.condition));
            parts.push(`Condição: ${obj ? obj.text : filters.condition}`);
        }

        return parts.length > 0 ? parts.join(' | ') : 'todos os produtos';
    },[filters])

    const activeFilterItems = useMemo(() => {
        const items = [];

        filters.categorys.forEach((cat, i) => {
            const obj = productFilters.category.find((c) => c.value === cat);
            if (obj) items.push({ key: `categorys-${i}`, filterKey: 'categorys', label: `Categoria: ${obj.text}`, value: cat });
        })
        filters.brand.forEach((m, i) => {
            items.push({ key: `brand-${i}`, filterKey: 'brand', label: `Marca: ${findOption('brand', m).name}`, value: m });
        })
        if (filters.condition) {
            items.push({ key: 'condition', filterKey: 'condition', label: `Condição: ${findOption('condition', filters.condition).name}`, value: filters.condition });
        }
        filters.gender.forEach((g, i) => {
            items.push({ key: `gender-${i}`, filterKey: 'gender', label: `Gênero: ${findOption('gender', g).name}`, value: g });
        })
        if (searchText.trim()) {
            items.push({ key: 'filter', filterKey: 'filter', label: `Busca: ${searchText}`, value: searchText });
        }

        return items;
    }, [filters, searchText])

    return {
        filters,
        filteredProducts,
        isPending,
        isError,
        sortOption,
        setSortOption,
        searchText,
        updateFilter,
        buildFilterText,
        activeFilterItems,
    }
}