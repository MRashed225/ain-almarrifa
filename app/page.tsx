"use client";
import {
	Phone,
	Mail,
	MapPin,
	Star,
	Users,
	Award,
	Clock,
	ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedText } from "@/components/animated-text";
import { ProfessionalBackground } from "@/components/professional-background";
import { GeometricShapes } from "@/components/geometric-shapes";
import { ServiceCarousel } from "@/components/service-carousel";

const services = [
	{
		title: "بطاقات تهنئة",
		description: "تصميمات متنوعة لبطاقات التهنئة للمناسبات المختلفة",
		folderName: "greeting-cards",
	},
	{
		title: "دعوات زفاف",
		description: "دعوات زفاف أنيقة وفاخرة بتصميمات عصرية وكلاسيكية",
		folderName: "wedding-invitations",
	},
	{
		title: "سيرة ذاتية",
		description: "تصميم سير ذاتية احترافية تبرز مهاراتك وخبراتك",
		folderName: "cv-resume",
	},
	{
		title: "بطاقات للمواليد",
		description: "بطاقات ترحيب بالمولود الجديد بتصميمات جميلة ومبهجة",
		folderName: "baby-cards",
	},
	{
		title: "شهادات شكر",
		description: "شهادات شكر وتقدير رسمية بتصميمات أنيقة ومهنية",
		folderName: "certificates",
	},
	{
		title: "إعلانات تجارية",
		description: "تصميم إعلانات تجارية جذابة وفعالة لترويج منتجاتك وخدماتك",
		folderName: "commercial-ads",
	},
	{
		title: "بطاقات ضيافة",
		description: "كروت ضيافة أنيقة للمناسبات والفعاليات الخاصة",
		folderName: "hospitality-cards",
	},
];

export default function Component() {
	return (
		<div
			className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100"
			dir="rtl"
		>
			{/* Hero Section */}
			<section className="relative py-20 px-4 overflow-hidden min-h-screen flex items-center">
				<ProfessionalBackground />
				<GeometricShapes />

				<div className="container mx-auto text-center relative z-10">
					<AnimatedText
						text="مؤسسة عين المعرفة"
						className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-glow"
						delay={200}
					/>

					<AnimatedText
						text="للخدمات الطلابية والإلكترونية"
						className="text-xl md:text-3xl font-semibold text-gradient mb-8"
						delay={400}
					/>

					<div className="transform transition-all duration-1000 delay-600 translate-y-0 opacity-100">
						<p className="text-lg md:text-xl text-gray-200 mb-10 max-w-4xl mx-auto leading-relaxed">
							مؤسسة متخصصة في الخدمات الطلابية والإلكترونية في مدينة حائل، نقدم
							لك مجموعة شاملة من الخدمات بجودة عالية وأسعار مناسبة. من تصوير
							المستندات ونسخها إلى تحضير العروض التقديمية والأبحاث، بالإضافة إلى
							الخدمات الطلابية المتنوعة.
						</p>

						{/* CTA Buttons */}
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
						<div className="text-center transform transition-all duration-700 delay-800 translate-y-0 opacity-100 hover-lift">
							<div className="w-20 h-20 glass-effect rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
								<Users className="h-10 w-10 text-blue-300" />
							</div>
							<h3 className="text-xl font-semibold mb-3 text-white">
								خدمة عملاء متميزة
							</h3>
							<p className="text-gray-300">فريق محترف يقدم أفضل خدمة للعملاء</p>
						</div>

						<div className="text-center transform transition-all duration-700 delay-1000 translate-y-0 opacity-100 hover-lift">
							<div className="w-20 h-20 glass-effect rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
								<Star className="h-10 w-10 text-yellow-300" />
							</div>
							<h3 className="text-xl font-semibold mb-3 text-white">
								جودة عالية
							</h3>
							<p className="text-gray-300">
								نضمن لك أعلى مستويات الجودة في جميع خدماتنا
							</p>
						</div>

						<div className="text-center transform transition-all duration-700 delay-1200 translate-y-0 opacity-100 hover-lift">
							<div className="w-20 h-20 glass-effect rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
								<Clock className="h-10 w-10 text-purple-300" />
							</div>
							<h3 className="text-xl font-semibold mb-3 text-white">
								سرعة في التنفيذ
							</h3>
							<p className="text-gray-300">
								نلتزم بالمواعيد المحددة لتسليم خدماتك
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Services Section */}
			<section className="py-16 px-4 bg-white">
				<div className="container mx-auto">
					<div className="text-center mb-12">
						<h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
							خدماتنا المتميزة
						</h2>
						<p className="text-lg text-gray-600 max-w-2xl mx-auto">
							نقدم مجموعة واسعة من خدمات التصاميم والطباعة لتلبية جميع
							احتياجاتك
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{services.map((service, index) => (
							<ServiceCarousel key={index} service={service} />
						))}
					</div>
				</div>
			</section>

			{/* Additional Services */}
			<section className="py-16 px-4 bg-gray-50">
				<div className="container mx-auto">
					<div className="text-center mb-12">
						<h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
							خدمات إضافية
						</h2>
						<p className="text-lg text-gray-600">خدمات أخرى نقدمها لك</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						<Card className="text-center border-1 border-gray-300 p-6 shadow-lg transition-shadow">
							<CardContent>
								<div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<Award className="h-6 w-6 text-blue-600" />
								</div>
								<h3 className="font-semibold mb-2">تصوير المستندات</h3>
								<p className="text-sm text-gray-600">
									تصوير وطباعة جميع أنواع المستندات
								</p>
							</CardContent>
						</Card>

						<Card className="text-center border-1 border-gray-300 p-6 shadow-lg transition-shadow">
							<CardContent>
								<div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<Award className="h-6 w-6 text-green-600" />
								</div>
								<h3 className="font-semibold mb-2">  خدمات حكومية</h3>
								<p className="text-sm text-gray-600">
تقديم جميع  الخدمات الحكومية 								</p>
							</CardContent>
						</Card>

						<Card className="text-center border-1 shadow-lg transition-shadow">
							<CardContent>
								<div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<Award className="h-6 w-6 text-purple-600" />
								</div>
								<h3 className="font-semibold mb-2">الأبحاث العلمية</h3>
								<p className="text-sm text-gray-600">
									إعداد وتنسيق الأبحاث العلمية
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Contact Section */}
			<section className="py-16 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
				{/* Animated background elements */}
				<div className="absolute inset-0">
					<div className="absolute top-10 right-20 w-32 h-32 bg-white/10 rounded-full animate-pulse" />
					<div
						className="absolute bottom-20 left-16 w-24 h-24 bg-white/5 rounded-full animate-bounce"
						style={{ animationDuration: "3s" }}
					/>
				</div>

				<div className="container mx-auto text-center relative z-10">
					<h2 className="text-3xl md:text-4xl font-bold mb-6">
						تواصل معنا الآن
					</h2>
					<p className="text-xl mb-8 opacity-90">
						نحن هنا لخدمتك وتلبية جميع احتياجاتك
					</p>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
						{/* Phone clickable */}
						<a
							href="tel:+966502111775"
							className="flex flex-col items-center space-y-2 hover-lift bg-white/10 backdrop-blur-sm rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-xl"
						>
							<Phone className="h-6 w-6" />
							<span className="text-lg font-semibold">+966 50 211 1775</span>
						</a>

						{/* Map clickable */}
						<a
							href="https://maps.app.goo.gl/qkdBxmTF2pcEui4D8?g_st=aw"
							target="_blank"
							rel="noopener noreferrer"
							className="flex flex-col items-center space-y-2 hover-lift bg-white/10 backdrop-blur-sm rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-xl"
						>
							<MapPin className="h-6 w-6" />
							<span className="text-lg font-semibold"> حائل -حي الخزامى -شارع الامير عبدالعزيز بن سعد </span>
							<span className="text-sm opacity-80"> بيروت سابقا-بجوار كيان كوفي </span>
						</a>

						{/* Map link (keep as is, but optional) */}
						<div className="flex flex-col items-center space-y-2 hover-lift bg-white/10 backdrop-blur-sm rounded-lg p-4">
							<ExternalLink className="h-6 w-6" />
							<a
								href="https://maps.app.goo.gl/qkdBxmTF2pcEui4D8?g_st=aw"
								target="_blank"
								rel="noopener noreferrer"
								className="text-lg font-semibold hover:underline"
							>
								موقعنا على الخريطة
							</a>
							<span className="text-sm opacity-80">اضغط للوصول إلينا</span>
						</div>
						<div className="flex flex-col items-center space-y-2 hover-lift bg-white/10 backdrop-blur-sm rounded-lg p-4">
	<ExternalLink className="h-6 w-6" />
	<a
		href="https://wa.me/966502111775"
		target="_blank"
		rel="noopener noreferrer"
		className="text-lg font-semibold hover:underline"
	>
		تواصل معنا على واتساب
	</a>
	<span className="text-sm opacity-80">اضغط لبدء المحادثة</span>
</div>

					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className="bg-gray-800 text-white py-8 px-4">
				<div className="container mx-auto text-center">
					<div className="flex items-center justify-center space-x-4 space-x-reverse mb-4">
						<div className="text-right">
							<h3 className="text-xl font-bold">مؤسسة عين المعرفة</h3>
							<p className="text-sm text-gray-400">
								للخدمات الطلابية والإلكترونية
							</p>
						</div>
					</div>
					<p className="text-gray-400 mb-2">
حائل -حي الخزامى-شارع الامير عبدالعزيز بن سعد -بيروت سابقا-بجوار كيان كوفي 
					</p>
					<p className="text-gray-400 mb-4">هاتف: +966 50 211 1775</p>
					<p className="text-gray-400 mb-4">
						جميع الحقوق محفوظة © 2018 مؤسسة عين المعرفة
					</p>
					<p className="text-sm text-gray-500">
						نقدم خدماتنا بأعلى معايير الجودة والاحترافية
					</p>
				</div>
			</footer>
		</div>
	);
}
