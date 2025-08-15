"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Globe, MessageCircle, CreditCard, Search, Copy, Save, Check, Shield, Smartphone, Database, List, Globe2 } from "lucide-react";

export default function Home() {
  const [bin, setBin] = useState("");
  const [month, setMonth] = useState("Random");
  const [year, setYear] = useState("Random");
  const [cvv, setCvv] = useState("");
  const [quantity, setQuantity] = useState("20");
  const [includeDate, setIncludeDate] = useState(true);
  const [includeCvv, setIncludeCvv] = useState(true);
  const [generatedCards, setGeneratedCards] = useState("");
  const [binLookup, setBinLookup] = useState("");
  const [binInfo, setBinInfo] = useState<{
    bin: string;
    bank: string;
    brand: string;
    level: string;
    country: string;
    phone: string;
    website: string;
  } | null>(null);

  // Luhn algorithm implementation
  const luhnCheck = (cardNumber: string): boolean => {
    const digits = cardNumber.replace(/\D/g, '').split('').map(Number);
    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = digits[i];
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  };

  const generateCardNumbers = () => {
    const results = [];
    const binPrefix = bin.replace(/x/gi, '');
    const qty = parseInt(quantity) || 1;

    for (let i = 0; i < qty; i++) {
      let cardNumber = binPrefix;

      // Complete the card number to 15 digits (we'll add check digit later)
      while (cardNumber.length < 15) {
        cardNumber += Math.floor(Math.random() * 10);
      }

      // Calculate check digit using Luhn algorithm
      let sum = 0;
      for (let j = 0; j < cardNumber.length; j++) {
        let digit = parseInt(cardNumber[j]);
        if (j % 2 === 0) { // Even positions (0-indexed)
          digit *= 2;
          if (digit > 9) digit -= 9;
        }
        sum += digit;
      }
      const checkDigit = (10 - (sum % 10)) % 10;
      cardNumber += checkDigit;

      // Format the card number
      const formatted = cardNumber.replace(/(.{4})/g, '$1 ').trim();

      // Generate expiration date
      let expDate = "";
      if (includeDate) {
        const expMonth = month === "Random" ? String(Math.floor(Math.random() * 12) + 1).padStart(2, '0') : month.padStart(2, '0');
        const expYear = year === "Random" ? String(2024 + Math.floor(Math.random() * 10)) : year;
        expDate = `${expMonth}/${expYear.slice(-2)}`;
      }

      // Generate CVV
      let cvvValue = "";
      if (includeCvv) {
        cvvValue = cvv || String(Math.floor(Math.random() * 900) + 100);
      }

      results.push(`${formatted}${expDate ? `|${expDate}` : ''}${cvvValue ? `|${cvvValue}` : ''}`);
    }

    setGeneratedCards(results.join('\n'));
  };

  const lookupBin = () => {
    if (!binLookup.trim()) {
      alert("Please enter a BIN number");
      return;
    }

    // Simulate BIN lookup with realistic data
    const brands = ["VISA", "MASTERCARD", "AMEX", "DISCOVER"];
    const levels = ["CLASSIC", "GOLD", "PLATINUM", "BUSINESS"];
    const countries = ["United States", "Canada", "United Kingdom", "Germany", "France"];
    const banks = ["Chase Bank", "Bank of America", "Wells Fargo", "Citibank", "HSBC"];

    const sampleBinData = {
      bin: binLookup,
      bank: banks[Math.floor(Math.random() * banks.length)],
      brand: brands[Math.floor(Math.random() * brands.length)],
      level: levels[Math.floor(Math.random() * levels.length)],
      country: countries[Math.floor(Math.random() * countries.length)],
      phone: "+1-800-" + Math.floor(Math.random() * 900 + 100) + "-" + Math.floor(Math.random() * 9000 + 1000),
      website: "www." + banks[Math.floor(Math.random() * banks.length)].toLowerCase().replace(" ", "") + ".com"
    };
    setBinInfo(sampleBinData);
  };

  const copyToClipboard = async () => {
    if (!generatedCards) {
      alert("No cards generated yet!");
      return;
    }

    try {
      await navigator.clipboard.writeText(generatedCards);
      alert("Cards copied to clipboard!");
    } catch (err) {
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = generatedCards;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert("Cards copied to clipboard!");
    }
  };

  const saveBins = () => {
    if (!generatedCards) {
      alert("No cards generated yet!");
      return;
    }

    const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(generatedCards);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "generated_cards.txt");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    alert("Cards saved to file!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile App Header */}
      <div className="bg-gray-900 text-white p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Smartphone className="w-8 h-8" />
            <div>
              <h3 className="font-semibold">NamsoGen Mobile</h3>
              <p className="text-sm text-gray-300">Download our complete app with all features</p>
            </div>
            <div className="flex items-center space-x-1 text-yellow-400">
              {[1,2,3,4,5].map(i => (
                <span key={i} className={i <= 4 ? "★" : "☆"}>★</span>
              ))}
              <span className="text-white ml-1">4.5</span>
            </div>
          </div>
          <Button className="bg-green-500 hover:bg-green-600">
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      {/* Language Selector */}
      <div className="py-4 text-center">
        <Select defaultValue="english">
          <SelectTrigger className="w-48 mx-auto bg-black text-white">
            <Globe className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="english">English</SelectItem>
            <SelectItem value="spanish">Español</SelectItem>
            <SelectItem value="portuguese">Português</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Telegram Channel */}
      <div className="max-w-4xl mx-auto px-4 mb-6">
        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
          <MessageCircle className="w-4 h-4 mr-2" />
          Join our Telegram Channel
        </Button>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <CreditCard className="w-8 h-8 mr-3" />
            <h1 className="text-4xl font-bold">Namso-Gen</h1>
          </div>
          <p className="text-xl text-gray-600 mb-4">Credit Card Generator Tool</p>
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              <span className="inline-block w-4 h-4 bg-blue-500 rounded-full mr-2"></span>
              Generated data is fictional. Numbers validated using Luhn algorithm for testing purposes only.
            </p>
          </div>
        </div>

        {/* Generator Form */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">BIN</label>
                <Input
                  placeholder="Use 'x' for random digits"
                  value={bin}
                  onChange={(e) => setBin(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Month</label>
                <Select value={month} onValueChange={setMonth}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Random">Random</SelectItem>
                    {Array.from({length: 12}, (_, i) => (
                      <SelectItem key={i+1} value={String(i+1)}>{String(i+1).padStart(2, '0')}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Year</label>
                <Select value={year} onValueChange={setYear}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Random">Random</SelectItem>
                    {Array.from({length: 10}, (_, i) => (
                      <SelectItem key={2024+i} value={String(2024+i)}>{2024+i}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  max="100"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">CVV</label>
              <Input
                placeholder="Random if left empty"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                className="max-w-xs"
              />
            </div>

            <div className="flex space-x-6 mb-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="date"
                  checked={includeDate}
                  onCheckedChange={(checked) => setIncludeDate(checked as boolean)}
                />
                <label htmlFor="date" className="text-sm font-medium">DATE</label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="cvv-checkbox"
                  checked={includeCvv}
                  onCheckedChange={(checked) => setIncludeCvv(checked as boolean)}
                />
                <label htmlFor="cvv-checkbox" className="text-sm font-medium">CVV</label>
              </div>
            </div>

            <Button
              onClick={generateCardNumbers}
              className="w-full bg-gray-700 hover:bg-gray-800 text-white py-3"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Generate
            </Button>
          </CardContent>
        </Card>

        {/* BIN Lookup Info */}
        <div className="bg-blue-50 p-4 rounded-lg mb-6 text-center">
          <p className="text-blue-800 mb-3">
            <span className="inline-block w-4 h-4 bg-blue-500 rounded-full mr-2"></span>
            Did you know? We have a BIN lookup tool!
          </p>
          <Button className="bg-gray-700 hover:bg-gray-800 text-white">
            <Search className="w-4 h-4 mr-2" />
            BIN Lookup
          </Button>
        </div>

        {/* Generated Cards */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <Textarea
              placeholder="Generated cards will appear here..."
              value={generatedCards}
              readOnly
              className="min-h-32 mb-4"
            />
            <div className="flex space-x-4">
              <Button onClick={copyToClipboard} className="bg-gray-700 hover:bg-gray-800 text-white">
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button onClick={saveBins} className="bg-gray-700 hover:bg-gray-800 text-white">
                <Save className="w-4 h-4 mr-2" />
                Bin Save
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* BIN Lookup Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="w-5 h-5 mr-2" />
              BIN Lookup
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Enter BIN (6-8 digits)</label>
                <Input
                  value={binLookup}
                  onChange={(e) => setBinLookup(e.target.value)}
                  placeholder="Enter BIN"
                />
              </div>
              <Button onClick={lookupBin} className="bg-gray-700 hover:bg-gray-800 text-white">
                <Search className="w-4 h-4 mr-2" />
                Lookup BIN
              </Button>

              {binInfo && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <div><strong>BIN:</strong> {binInfo.bin}</div>
                    <div><strong>Bank:</strong> {binInfo.bank}</div>
                    <div><strong>Brand:</strong> {binInfo.brand}</div>
                    <div><strong>Level:</strong> {binInfo.level}</div>
                    <div><strong>Country:</strong> {binInfo.country}</div>
                    <div><strong>Phone:</strong> {binInfo.phone}</div>
                    <div className="col-span-2"><strong>Website:</strong> {binInfo.website}</div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Documentation Section */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 flex items-center">
            <CreditCard className="w-8 h-8 mr-3" />
            NamsoGen: Comprehensive Guide to Credit Card Number Generation, Luhn Algorithm, and Ethical Use
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Introduction</h3>
              <p className="text-gray-600 mb-6">
                NamsoGen is a powerful and user-friendly tool designed for developers, testers, and QA professionals who need to generate valid credit card numbers for testing payment systems, e-commerce platforms, and financial applications.
              </p>

              <h3 className="text-xl font-semibold mb-4">How to Use NamsoGen</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-600 mb-6">
                <li><strong>Access the Tool:</strong> Open NamsoGen in your browser.</li>
                <li><strong>Enter BIN:</strong> Input the first 6-8 digits of the card number.</li>
                <li><strong>Customize Card Details:</strong> Set parameters for generation.</li>
                <li><strong>Generate Numbers:</strong> Click the "Generate" button.</li>
                <li><strong>Copy or Download:</strong> Use the generated numbers for testing.</li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Understanding the Luhn Algorithm</h3>
              <p className="text-gray-600 mb-4">
                The Luhn algorithm is a simple checksum formula used to validate credit card numbers. Developed by IBM scientist Hans Peter Luhn in 1954.
              </p>

              <h4 className="text-lg font-medium mb-2">How it Works:</h4>
              <ol className="list-decimal list-inside space-y-1 text-gray-600 mb-6">
                <li>Double every second digit from the right</li>
                <li>Sum all the digits</li>
                <li>If divisible by 10, the number is valid</li>
              </ol>

              <h3 className="text-xl font-semibold mb-4">Ethical Considerations</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li><strong>Testing Only:</strong> Use only for testing purposes</li>
                <li><strong>Respect Privacy:</strong> Don't use real customer data</li>
                <li><strong>Compliance:</strong> Follow relevant laws and regulations</li>
                <li><strong>Security:</strong> Handle test data securely</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile App Features */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center">
                <Smartphone className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">NamsoGen Mobile</h3>
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => (
                      <span key={i} className={i <= 4 ? "★" : "☆"}>★</span>
                    ))}
                  </div>
                  <span>4.5 (10k+ downloads)</span>
                </div>
                <p className="text-gray-300">Experience the full power of NamsoGen on your Android device</p>
              </div>
            </div>
            <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3">
              <Download className="w-5 h-5 mr-2" />
              Download Now
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: CreditCard, title: "NamsoGen", desc: "Generate valid card numbers" },
              { icon: Search, title: "BIN Checker", desc: "Verify card information" },
              { icon: Database, title: "BIN Save", desc: "Store your BINs securely" },
              { icon: List, title: "Proxy List", desc: "Access proxy servers" },
              { icon: Check, title: "Proxy Checker", desc: "Verify proxy status" },
              { icon: Globe2, title: "IP Analysis", desc: "Analyze IP addresses" }
            ].map((feature, index) => (
              <Card key={index} className="bg-gray-800 border-gray-700">
                <CardContent className="p-6 text-center">
                  <feature.icon className="w-8 h-8 mx-auto mb-3 text-green-400" />
                  <h4 className="font-semibold text-white mb-2">{feature.title}</h4>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex justify-center space-x-8 mb-4">
            <a href="#" className="text-gray-600 hover:text-gray-800">Home</a>
            <a href="#" className="text-gray-600 hover:text-gray-800">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-gray-808">Terms of Use</a>
            <a href="#" className="text-gray-600 hover:text-gray-800">Bin Save</a>
          </div>
          <p className="text-gray-500">© 2025 File Encryptor. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
