export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string}>
}) {

    // destructure slug dari params
    const { slug } = await params

    return (
        <div className="flex flex-col items-center pt-50 justify-center">
            <h1>Detail Product</h1>
            <p>
                Ini adalah halaman:{" "}
                <span className="text-red-500 font-semibold">{slug}</span>
            </p>
        </div>
    )
}

// http://localhost:3000/products/laptop-magang