"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, X, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useServiceImages } from "@/hooks/useServiceImages";

// Service mapping to get title and description
const servicesMap: Record<string, { title: string; description: string }> = {
	"greeting-cards": {
		title: "بطاقات تهنئة",
		description: "تصميمات متنوعة لبطاقات التهنئة للمناسبات المختلفة",
	},
	"wedding-invitations": {
		title: "دعوات زفاف",
		description: "دعوات زفاف أنيقة وفاخرة بتصميمات عصرية وكلاسيكية",
	},
	"cv-resume": {
		title: "سيرة ذاتية",
		description: "تصميم سير ذاتية احترافية تبرز مهاراتك وخبراتك",
	},
	"baby-cards": {
		title: "بطاقات للمواليد",
		description: "بطاقات ترحيب بالمولود الجديد بتصميمات جميلة ومبهجة",
	},
	certificates: {
		title: "شهادات شكر",
		description: "شهادات شكر وتقدير رسمية بتصميمات أنيقة ومهنية",
	},
	"commercial-ads": {
		title: "إعلانات تجارية",
		description: "تصميم إعلانات تجارية جذابة وفعالة لترويج منتجاتك وخدماتك",
	},
	"hospitality-cards": {
		title: "كروت ضيافة",
		description: "كروت ضيافة أنيقة للمناسبات والفعاليات الخاصة",
	},
};

export default function ViewImagePage() {
	const params = useParams();
	const router = useRouter();
	const [currentIndex, setCurrentIndex] = useState(0);

	const serviceName = params.service as string;
	const imageIndexParam = params.imageIndex as string;

	// Get service info
	const serviceInfo = servicesMap[serviceName] || {
		title: serviceName,
		description: "",
	};

	// Fetch images for this service
	const { images, loading, error } = useServiceImages(serviceName);

	// Set initial image index
	useEffect(() => {
		const index = parseInt(imageIndexParam, 10);
		if (!isNaN(index) && index >= 0) {
			setCurrentIndex(index);
		}
	}, [imageIndexParam]);

	// Keyboard navigation
	useEffect(() => {
		const handleKeyPress = (e: KeyboardEvent) => {
			if (e.key === "ArrowLeft") {
				nextImage();
			} else if (e.key === "ArrowRight") {
				prevImage();
			} else if (e.key === "Escape") {
				router.push("/");
			}
		};

		window.addEventListener("keydown", handleKeyPress);
		return () => window.removeEventListener("keydown", handleKeyPress);
	}, [images.length, currentIndex]);

	const nextImage = () => {
		if (images.length > 0) {
			setCurrentIndex((prev) => (prev + 1) % images.length);
		}
	};

	const prevImage = () => {
		if (images.length > 0) {
			setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
		}
	};

	const goBack = () => {
		router.push("/");
	};

	if (loading) {
		return (
			<div
				className="min-h-screen bg-black flex items-center justify-center"
				dir="rtl"
			>
				<div className="text-center text-white">
					<Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
					<p>جاري تحميل الصور...</p>
				</div>
			</div>
		);
	}

	if (error || images.length === 0) {
		return (
			<div
				className="min-h-screen bg-black flex items-center justify-center"
				dir="rtl"
			>
				<div className="text-center text-white">
					<p className="mb-4">خطأ في تحميل الصور</p>
					<Button onClick={goBack} variant="outline">
						<ArrowLeft className="ml-2 h-4 w-4" />
						العودة للرئيسية
					</Button>
				</div>
			</div>
		);
	}

	const currentImage = images[currentIndex];

	return (
		<div className="min-h-screen bg-black text-white relative" dir="rtl">
			{/* Header */}
			<div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent p-4">
				<div className="flex items-center justify-between">
					<div className="flex items-center space-x-4 space-x-reverse">
						<Button
							onClick={goBack}
							variant="ghost"
							size="sm"
							className="text-white hover:bg-white/20"
						>
							<ArrowLeft className="ml-2 h-4 w-4" />
							العودة
						</Button>
					</div>
					<div className="text-center flex-1">
						<h1 className="text-xl font-bold">{serviceInfo.title}</h1>
						<p className="text-sm text-gray-300">
							صورة {currentIndex + 1} من {images.length}
						</p>
					</div>
					<Button
						onClick={goBack}
						variant="ghost"
						size="icon"
						className="text-white hover:bg-white/20"
					>
						<X className="h-5 w-5" />
					</Button>
				</div>
			</div>

			{/* Main Image */}
			<div className="flex items-center justify-center min-h-screen p-4 pt-20">
				<div className="relative max-w-6xl max-h-[80vh] w-full">
					{currentImage && (
						<Image
							src={currentImage}
							alt={`${serviceInfo.title} - صورة ${currentIndex + 1}`}
							width={1200}
							height={800}
							className="object-contain w-full h-full max-h-[80vh]"
							unoptimized={true}
							priority
						/>
					)}
				</div>
			</div>

			{/* Navigation Controls */}
			{images.length > 1 && (
				<>
					{/* Previous Button */}
					<Button
						onClick={prevImage}
						variant="ghost"
						size="icon"
						className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12"
					>
						<ChevronRight className="h-8 w-8" />
					</Button>

					{/* Next Button */}
					<Button
						onClick={nextImage}
						variant="ghost"
						size="icon"
						className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12"
					>
						<ChevronLeft className="h-8 w-8" />
					</Button>
				</>
			)}

			{/* Bottom Thumbnails */}
			{images.length > 1 && (
				<div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm rounded-lg p-2">
					<div className="flex space-x-2 space-x-reverse max-w-xs overflow-x-auto">
						{images.map((image, index) => (
							<button
								key={index}
								onClick={() => setCurrentIndex(index)}
								className={`relative w-16 h-16 flex-shrink-0 rounded overflow-hidden border-2 transition-all ${
									index === currentIndex
										? "border-white scale-110"
										: "border-transparent opacity-60 hover:opacity-80"
								}`}
							>
								<Image
									src={image}
									alt={`صورة ${index + 1}`}
									fill
									className="object-cover"
									unoptimized={true}
								/>
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
