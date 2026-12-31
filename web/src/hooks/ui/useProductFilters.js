import { useState, useMemo } from 'react';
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
    const { filters, searchText } = useMemo(() => {
        const searchParams = new URLSearchParams(location.search);
        const filter = searchParams.get('filter') || '';
        // buscar por "nike" ou "usado" vale como marcar o filtro
        const matching = (key) => productFilters[key].filter(({ value }) => value === normalize(filter)).map(({ value }) => value);
        const [brand, gender, condition] = ['brand', 'gender', 'condition'].map(matching);
        const isKnown = [brand, gender, condition].some((values) => values.length);

        return {
            filters: {
                categorys: [category, ...searchParams.getAll('cat')].filter(Boolean),
                brand: [...new Set([...searchParams.getAll('brand'), ...brand])],
                gender: [...new Set([...searchParams.getAll('gender'), ...gender])],
                condition: searchParams.get('condition') || condition[0] || '',
            },
            searchText: isKnown ? '' : filter,
        }
    }, [category, location.search])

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
        const toggle = (key) => filterKey !== key ? filters[key]
            : filters[key].includes(value) ? filters[key].filter((item) => item !== value) : [...filters[key], value];
        const [primary, ...extraCategorys] = toggle('categorys');
        const condition = filterKey !== 'condition' ? filters.condition : filters.condition === value ? '' : value;

        const searchParams = new URLSearchParams();
        extraCategorys.forEach((item) => searchParams.append('cat', item));
        toggle('brand').forEach((item) => searchParams.append('brand', item));
        toggle('gender').forEach((item) => searchParams.append('gender', item));
        if (condition) searchParams.set('condition', condition);
        if (searchText && filterKey !== 'filter') searchParams.set('filter', searchText);

        navigate({ pathname: primary ? `/produtos/${primary}` : '/produtos', search: searchParams.toString() });
    }

    const activeFilterItems = useMemo(() => {
        const items = [];

        filters.categorys.forEach((cat, i) => {
            items.push({ key: `categorys-${i}`, filterKey: 'categorys', label: `Categoria: ${findOption('category', cat).name}`, value: cat });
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
        updateFilter,
        activeFilterItems,
    }
}
