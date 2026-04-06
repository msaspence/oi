import type { FuseOptionKey, FuseResult, IFuseOptions } from 'fuse.js'
import Fuse from 'fuse.js'
import { useMemo } from 'react'

export function useFuzzySearch<T>(
  list: T[],
  searchTerm: string,
  options: IFuseOptions<T> & { keys: Array<FuseOptionKey<T>>; limit?: number },
) {
  const {
    limit,
    isCaseSensitive,
    ignoreDiacritics,
    distance,
    findAllMatches,
    getFn,
    ignoreLocation,
    ignoreFieldNorm,
    fieldNormWeight,
    includeMatches,
    includeScore,
    keys,
    location,
    minMatchCharLength,
    shouldSort,
    sortFn,
    threshold,
    useExtendedSearch,
  } = options || {}
  const fuse = useMemo(() => {
    const fuseOptions: IFuseOptions<T> = {
      isCaseSensitive,
      ignoreDiacritics,
      distance,
      findAllMatches,
      getFn,
      ignoreLocation,
      ignoreFieldNorm,
      fieldNormWeight,
      includeMatches,
      includeScore,
      location,
      minMatchCharLength,
      shouldSort,
      threshold,
      useExtendedSearch,
    }
    if (keys) fuseOptions.keys = keys
    if (sortFn) fuseOptions.sortFn = sortFn
    return new Fuse([], fuseOptions)
  }, [
    isCaseSensitive,
    ignoreDiacritics,
    distance,
    findAllMatches,
    getFn,
    ignoreLocation,
    ignoreFieldNorm,
    fieldNormWeight,
    includeMatches,
    includeScore,
    keys,
    location,
    minMatchCharLength,
    shouldSort,
    sortFn,
    threshold,
    useExtendedSearch,
  ])
  return useMemo<FuseResult<T>[]>(() => {
    fuse.setCollection(list)
    const results = fuse.search(searchTerm)
    if (!searchTerm) return list.map((item, refIndex) => ({ item, refIndex }))
    return limit ? results.slice(0, limit) : results
  }, [fuse, searchTerm, limit, list])
}
