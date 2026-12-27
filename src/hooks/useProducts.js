const { products, isLoading, error, retry } = useProducts()
if (isLoading) return <Loading />
if (error) return <ErrorMessage message={error} onRetry={retry} />