import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DiseaseResult } from "@/types";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function DiseaseDetectionCard() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image under 5MB",
          variant: "destructive",
        });
        return;
      }
      setSelectedFile(file);
      analyzeImage(file);
    }
  };

  const analyzeImage = async (file: File) => {
    setIsAnalyzing(true);
    setResult(null);
    
    try {
      const formData = new FormData();
      formData.append('image', file);
      
      const response = await apiRequest('POST', '/api/plantid', formData);
      const data = await response.json();
      setResult(data);
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Unable to analyze the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Disease Detection</h2>
      
      <div 
        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-agri-green transition-colors cursor-pointer"
        onClick={() => document.getElementById('file-upload')?.click()}
        data-testid="upload-area"
      >
        <Upload className="text-3xl text-gray-400 mb-3 mx-auto" />
        <p className="text-gray-600 mb-2">Upload leaf image for analysis</p>
        <p className="text-sm text-gray-500">Supported: JPG, PNG (max 5MB)</p>
        <input
          id="file-upload"
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileUpload}
          data-testid="input-file"
        />
      </div>
      
      {selectedFile && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
          </p>
        </div>
      )}
      
      {isAnalyzing && (
        <div className="mt-4 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-agri-green border-t-transparent rounded-full mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Analyzing image...</p>
        </div>
      )}
      
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4"
            data-testid="disease-results"
          >
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="text-red-500 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-red-800" data-testid="text-disease-name">
                    {result.disease}
                  </h3>
                  <p className="text-sm text-red-700 mt-1" data-testid="text-confidence">
                    Confidence: {result.confidence}%
                  </p>
                  {result.symptoms.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-700">Symptoms:</p>
                      <ul className="text-sm text-gray-600 mt-1 list-disc list-inside">
                        {result.symptoms.map((symptom, index) => (
                          <li key={index}>{symptom}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-3">
                    <p className="text-sm font-medium text-gray-700">Treatment:</p>
                    <p className="text-sm text-gray-600 mt-1" data-testid="text-treatment">
                      {result.treatment}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
