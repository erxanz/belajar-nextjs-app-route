export default async function BlogDetailPage({
    params,
}: {
    params: Promise<{
        category: string
        slug: string
    }>
}) {

    const { category, slug } = await params

    return (
        <div className="flex flex-col items-center justify-center h-screen gap-4">
            <h1 className="text-3xl font-bold">Detail Blog</h1>

            <p>
                Category:{" "}
                <span className="text-blue-500 font-semibold">
                    {category}
                </span>
            </p>

            <p>
                Slug:{" "}
                <span className="text-red-500 font-semibold">
                    {slug}
                </span>
            </p>
        </div>
    )
}

// http://localhost:3000/blog/makanan/nasi-goreng