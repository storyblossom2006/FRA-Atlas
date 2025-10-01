import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  MapPin, 
  Users, 
  Shield, 
  Building, 
  Eye,
  ArrowLeft,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from 'react-i18next';
import { toast } from "@/hooks/use-toast";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password || !selectedRole) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please fill in all fields"
      });
      return;
    }

    setIsLoading(true);

    try {
      const success = await login(username, password);
      
      if (success) {
        toast({
          title: "Login Successful",
          description: "Welcome to GeoSyncGIS!"
        });
        navigate('/dashboard');
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "Incorrect credentials. Please try again."
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error", 
        description: "An error occurred during login"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-forest rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex items-center justify-center">
                <h1 className="text-xl font-bold text-primary">GeoSyncGIS</h1>
              </div>
            </Link>
            
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-forest text-primary-foreground">
                <Shield className="w-8 h-8" />
              </div>
              
              <CardTitle className="text-2xl">
                {t('login.title')}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {t('login.subtitle')}
              </p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">{t('login.username')}</Label>
                  <Input 
                    id="username" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="demo_user"
                    disabled={isLoading}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">{t('login.password')}</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="demo123"
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">{t('login.role')}</Label>
                  <Select value={selectedRole} onValueChange={setSelectedRole} disabled={isLoading}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('login.selectRole')} />
                    </SelectTrigger>
                    <SelectContent className="bg-background">
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="state">State Officer</SelectItem>
                      <SelectItem value="district">District Officer</SelectItem>
                      <SelectItem value="ngo">NGO User</SelectItem>
                      <SelectItem value="public">Public Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-forest" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <LoadingSpinner className="w-4 h-4 mr-2" />
                      Signing In...
                    </>
                  ) : (
                    t('login.loginButton')
                  )}
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                  <a href="#" className="text-primary hover:underline">
                    {t('login.forgotPassword')}
                  </a>
                </div>
              </form>

              {/* Demo Credentials */}
              {/* <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{t('login.demoCredentials')}</span>
                </div>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div>{t('login.credentials.admin')}</div>
                  <div>{t('login.credentials.state')}</div>
                  <div>{t('login.credentials.district')}</div>
                  <div>{t('login.credentials.ngo')}</div>
                  <div>{t('login.credentials.public')}</div>
                </div>
              </div> */}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}