"use client";

import { useState, useEffect } from "react";
import {
	ChevronLeft,
	ChevronRight,
	Loader2,
	AlertCircle,
	RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useServiceImages } from "@/hooks/useServiceImages";

interface ServiceCarouselProps {
	service: {
		title: string;
		description: string;
		folderName: string;
	};
}

export function ServiceCarousel({ service }: ServiceCarouselProps) {
	const router = useRouter();
	const [currentIndex, setCurrentIndex] = useState(0);
	const [imageLoadErrors, setImageLoadErrors] = useState<string[]>([]);
	const { images, loading, error, refetch } = useServiceImages(
		service.folderName
	);

	useEffect(() => {
		console.log(`🎠 ServiceCarousel for ${service.title}:`, {
			folderName: service.folderName,
			imageCount: images.length,
			loading,
			error,
			currentImages: images.slice(0, 3), // Log first 3 URLs
		});
	}, [images, loading, error, service.title, service.folderName]);

	// Auto-scroll images every 3 seconds
	useEffect(() => {
		if (images.length > 1) {
			const interval = setInterval(() => {
				setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
			}, 3000);

			return () => clearInterval(interval);
		}
	}, [images.length]);

	const nextSlide = () => {
		if (images.length > 0) {
			setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
		}
	};

	const prevSlide = () => {
		if (images.length > 0) {
			setCurrentIndex(
				(prevIndex) => (prevIndex - 1 + images.length) % images.length
			);
		}
	};

	const handleImageLoadError = (errorMsg: string) => {
		setImageLoadErrors((prev) => [...prev, errorMsg]);
	};

	const handleImageLoadSuccess = () => {
		// Clear any previous errors for this image
		setImageLoadErrors([]);
	};

	const handleImageClick = () => {
		router.push(`/view-image/${service.folderName}/${currentIndex}`);
	};

	if (loading) {
		return (
			<Card className="overflow-hidden border-1 shadow-lg">
				<CardContent className="p-0">
					<div className="relative h-64 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
						<Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-3" />
						<span className="text-gray-600 text-sm font-medium">
							جاري تحميل الصور...
						</span>
						<span className="text-gray-500 text-xs mt-1">
							المجلد: {service.folderName}
						</span>
					</div>
					<div className="p-6">
						<h3 className="text-xl font-bold mb-2 text-right">
							{service.title}
						</h3>
						<p className="text-gray-600 text-right">{service.description}</p>
					</div>
				</CardContent>
			</Card>
		);
	}

	if (error || images.length === 0) {
		return (
			<Card className="overflow-hidden">
				<CardContent className="p-0">
					<div className="relative h-64 flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-red-50">
						<AlertCircle className="h-8 w-8 text-orange-500 mb-3" />
						<div className="text-center px-4">
							<div className="text-gray-700 font-medium mb-2">
								{error ? "خطأ في تحميل الصور" : "لا توجد صور متاحة"}
							</div>
							<div className="text-sm text-gray-600 mb-2">
								المجلد: {service.folderName}
							</div>
							{error && (
								<div className="text-xs text-red-600 mb-3">{error}</div>
							)}
							<Button
								onClick={refetch}
								size="sm"
								variant="outline"
								className="text-xs bg-transparent"
							>
								<RefreshCw className="h-3 w-3 ml-1" />
								إعادة المحاولة
							</Button>
						</div>
					</div>
					<div className="p-6">
						<h3 className="text-xl font-bold mb-2 text-right">
							{service.title}
						</h3>
						<p className="text-gray-600 text-right">{service.description}</p>
					</div>
				</CardContent>
			</Card>
		);
	}

	const currentImageUrl = images[currentIndex];

	return (
		<Card className="overflow-hidden border-1 shadow-lg transition-all duration-300 group  from-blue-200 via-purple-200 to-pink-200">
			<CardContent className="p-0">
				<div className="relative">
					<div
						className="relative h-64 overflow-hidden bg-white cursor-pointer"
						onClick={handleImageClick}
					>
						{currentImageUrl ? (
							<Image
								src={currentImageUrl || "/placeholder.svg"}
								alt={`${service.title} - صورة ${currentIndex + 1}`}
								fill
								className="object-contain transition-opacity duration-300 hover:scale-105 transition-transform"
								sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
								priority={currentIndex === 0}
								onLoad={handleImageLoadSuccess}
								onError={(e) => handleImageLoadError(e.currentTarget.src)}
								unoptimized={true}
							/>
						) : (
							<div className="w-full h-full flex items-center justify-center">
								<div className="text-center">
									<AlertCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
									<div className="text-gray-500 text-sm">صورة غير متاحة</div>
								</div>
							</div>
						)}
					</div>

					{/* Navigation buttons - only show if more than 1 image */}
					{images.length > 1 && (
						<>
							<Button
								variant="outline"
								size="icon"
								className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/95 hover:bg-white shadow-lg border-0 backdrop-blur-sm"
								onClick={(e) => {
									e.stopPropagation();
									prevSlide();
								}}
							>
								<ChevronLeft className="h-4 w-4" />
							</Button>
							<Button
								variant="outline"
								size="icon"
								className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/95 hover:bg-white shadow-lg border-0 backdrop-blur-sm"
								onClick={(e) => {
									e.stopPropagation();
									nextSlide();
								}}
							>
								<ChevronRight className="h-4 w-4" />
							</Button>

							{/* Dots indicator */}
							<div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
								{images.map((_, index) => (
									<button
										key={index}
										className={`w-2 h-2 rounded-full transition-all duration-200 ${
											index === currentIndex
												? "bg-white scale-125 shadow-lg"
												: "bg-white/60 hover:bg-white/80"
										}`}
										onClick={(e) => {
											e.stopPropagation();
											setCurrentIndex(index);
										}}
									/>
								))}
							</div>
						</>
					)}
				</div>

				<div className="p-6">
					<h3 className="text-xl font-bold mb-2 text-right">{service.title}</h3>
					<p className="text-gray-600 text-right leading-relaxed">
						{service.description}
					</p>
				</div>
			</CardContent>
		</Card>
	);
}
